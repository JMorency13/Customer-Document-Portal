const { BlobSASPermissions, generateBlobSASQueryParameters } = require('@azure/storage-blob');

module.exports = {
  async saveMetadata(metadata) {
    // TODO: Save metadata to database or file
    return true;
  },
  async getMetadata(userId, isAdmin) {
    // TODO: Retrieve metadata from database or file
    return [];
  },
  async generateSasUrl(blobClient, expiresOn) {
    const { accountName } = blobClient.containerClient.blobServiceClient.credential;
    const containerName = blobClient.containerName;
    const blobName = blobClient.name;

    // You need your Azure Storage account key from environment variables
    const sharedKeyCredential = blobClient.containerClient.blobServiceClient.credential;

    const sasParams = generateBlobSASQueryParameters({
      containerName,
      blobName,
      permissions: BlobSASPermissions.parse("r"), // "r" for read
      expiresOn,
    }, sharedKeyCredential);

    return `${blobClient.url}?${sasParams.toString()}`;
  }
};