require('dotenv').config();
const express = require('express');
const router = express.Router(); // <-- CHANGE HERE
const multer = require('multer');
const { BlobServiceClient } = require('@azure/storage-blob');
const { v4: uuidv4 } = require('uuid');
const cors = require('cors');
const metadataStore = require('./metadataStore');
const { ensureSignedIn } = require('../middleware/authentication');

const upload = multer();
router.use(express.json());

const containerName = process.env.CONTAINER_NAME;
const blobServiceClient = BlobServiceClient.fromConnectionString(process.env.AZURE_STORAGE_CONNECTION_STRING);
const containerClient = blobServiceClient.getContainerClient(containerName);

// Upload API
router.post('/upload', upload.single('file'), async (req, res) => {
  const file = req.file;
  const uploaderId = 'anonymous';
  const blobName = `${uuidv4()}-${file.originalname}`;

  try {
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

// Get Metadata
router.get('/metadata', ensureSignedIn, async (req, res) => {
  const userId = req.user.id;
  const isAdmin = req.user.role === 'admin';
  try {
    const blobs = [];
    for await (const blob of containerClient.listBlobsFlat()) {
      blobs.push({
        fileName: blob.name,
        fileType: blob.properties.contentType || "unknown",
        uploadTime: blob.properties.createdOn || blob.properties.lastModified,
        uploaderId: "unknown",
        status: "Success",
        blobName: blob.name,
      });
    }
    res.json(blobs);
  } catch (err) {
    res.status(500).json({ message: "Failed to list blobs", error: err.message });
  }
});

// File download
router.get('/download/:blobName', ensureSignedIn, async (req, res) => {
  const blobName = req.params.blobName;
  const blobClient = containerClient.getBlobClient(blobName);

  const expiresOn = new Date(new Date().valueOf() + 3600 * 1000);
  const sasUrl = await metadataStore.generateSasUrl(blobClient, expiresOn);
  res.json({ downloadUrl: sasUrl });
});


module.exports = router;

