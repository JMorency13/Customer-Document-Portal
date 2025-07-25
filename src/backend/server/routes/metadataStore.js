const { BlobSASPermissions, generateBlobSASQueryParameters, StorageSharedKeyCredential } = require('@azure/storage-blob');
const accountName = process.env.AZURE_STORAGE_ACCOUNT_NAME;
const accountKey = process.env.AZURE_STORAGE_KEY;
const sharedKeyCredential = new StorageSharedKeyCredential(accountName, accountKey);

module.exports = {
  async saveMetadata(metadata) {
    return true;
  },
  async getMetadata(userId, isAdmin) {
    if (isAdmin) {
      return metadataList;
    }
    // Otherwise, filter by uploaderId
    return metadataList.filter(m => m.uploaderId === userId);
  },
  async generateSasUrl(blobClient, expiresOn) {
    const containerName = blobClient.containerName;
    const blobName = blobClient.name;

    const sasParams = generateBlobSASQueryParameters({
      containerName,
      blobName,
      permissions: BlobSASPermissions.parse("r"),
      expiresOn,
    }, sharedKeyCredential);

    return `${blobClient.url}?${sasParams.toString()}`;
  }
};