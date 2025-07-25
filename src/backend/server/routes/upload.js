const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer();
const { v4: uuidv4 } = require('uuid');
const { isSupportedFormat, scanBuffer, getScanResult } = require('./malwareScan');
const { containerClient } = require('../azureBlobClient'); // Correct path!
const metadataStore = require('./metadataStore'); // Adjust path if needed

router.post('/', upload.single('file'), async (req, res) => {
  const file = req.file;
  const uploaderId = 'anonymous';
  const blobName = `${uuidv4()}-${file.originalname}`;

  // 1. Check file format
  if (!isSupportedFormat(file.originalname)) {
    return res.status(400).json({ message: 'Unsupported file format.' });
  }

  try {
    // 2. Scan the file for malware
    const { scanId } = await scanBuffer(file.buffer, file.originalname);

    // 3. Wait for scan result (polling)
    let scanResult;
    let attempts = 0;
    do {
      await new Promise(r => setTimeout(r, 3000)); // Wait 3 seconds
      scanResult = await getScanResult(scanId);
      attempts++;
    } while (scanResult.data.attributes.status !== 'completed' && attempts < 10);

    const stats = scanResult.data.attributes.stats;
    if (stats.malicious > 0 || stats.suspicious > 0) {
      // Save metadata for malware-detected file
      const metadata = {
        fileName: file.originalname,
        fileType: file.mimetype,
        uploadTime: new Date().toISOString(),
        uploaderId,
        status: 'Malware Detected',
        customFields: req.body.customFields || {},
        blobName
      };
      await metadataStore.saveMetadata(metadata);

      return res.status(400).json({ message: 'Malware file detected. Upload blocked.', stats });
    }

    // 4. If clean, upload to Azure Blob Storage
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);
    await blockBlobClient.upload(file.buffer, file.size);

    const metadata = {
      fileName: file.originalname,
      fileType: file.mimetype,
      uploadTime: new Date().toISOString(),
      uploaderId,
      status: 'Success',
      customFields: req.body.customFields || {},
      blobName
    };

    await metadataStore.saveMetadata(metadata);
    res.status(200).json({ message: 'Upload successful', metadata });
  } catch (err) {
    const metadata = {
      fileName: file.originalname,
      fileType: file.mimetype,
      uploadTime: new Date().toISOString(),
      uploaderId,
      status: 'Failed',
      error: err.message
    };
    await metadataStore.saveMetadata(metadata);
    res.status(500).json({ message: 'Upload failed', error: err.message });
  }
});

module.exports = router;