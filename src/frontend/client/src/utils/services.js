export async function uploadDocument(formData) {
  const response = await fetch('http://localhost:5000/documents/upload', {
    method: 'POST',
    body: formData,
    // Do not set Content-Type header; browser will set it with boundary
    credentials: 'include', // if using cookies for auth
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Upload failed');
  }

  return response.json();
}