import React, { useState } from "react";
// import { Button, Typography, Box} from "@mui/material";
import { useDropzone } from "react-dropzone";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';


import {
  Box,
  Button,
  Typography,
  LinearProgress,
  TextField,
  Snackbar,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import Layout from "../components/Layout";
import { uploadDocument } from "../utils/services";

const MAX_FILE_SIZE = 50 * 1024 * 1024;
const ACCEPTED_FORMATS = [
  "application/pdf",
  "text/plain",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

function UploadComponent() {
  const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [errorMessages, setErrorMessages] = useState([]);

  const onDrop = (acceptedFiles, rejectedFiles) => {
    const validFiles = [];
    const errors = [];

    rejectedFiles.forEach((file) => {
      const reason = file.errors[0]?.code === "file-too-large"
        ? `File ${file.file.name} exceeds the 50MB limit.`
        : `File ${file.file.name} is not a supported format.`;
      errors.push({ id: Date.now() + Math.random(), message: reason });
    });

    acceptedFiles.forEach((file) => {
      if (file.size <= MAX_FILE_SIZE && ACCEPTED_FORMATS.includes(file.type)) {
        validFiles.push({
          file,
          name: file.name,
          size: file.size,
          type: file.type,
          progress: 0,
        });
      } else {
        errors.push({
          id: Date.now() + Math.random(),
          message: `File ${file.name} is not a supported format or exceeds the size limit.`,
        });
      }
    });

    if (errors.length > 0) {
      setErrorMessages((prev) => [...prev, ...errors]);
    }

    setFiles((prev) => [...prev, ...validFiles]);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: ACCEPTED_FORMATS.join(","),
    maxSize: MAX_FILE_SIZE,
  });


  

const handleUpload = () => {
  files.forEach((fileObj) => {
    const formData = new FormData();
    formData.append("file", fileObj.file);

    fetch("http://localhost:5000/upload", { // <-- Use your backend upload endpoint
      method: "POST",
      body: formData,
    })
      .then(async res => {
        const data = await res.json();
        setUploadProgress((prevProgress) => ({
          ...prevProgress,
          [fileObj.name]: 100,
        }));

        // Show backend message (malware, unsupported, or success)
        if (!res.ok) {
          setErrorMessages((prevErrors) => [
            ...prevErrors,
            {
              id: Date.now() + Math.random(),
              message: data.message || data.error || "Upload failed.",
            },
          ]);
        } else {
          setErrorMessages((prevErrors) => [
            ...prevErrors,
            {
              id: Date.now() + Math.random(),
              message: data.message || "Upload successful.",
            },
          ]);
        }
      })
      .catch(err => {
        setErrorMessages((prevErrors) => [
          ...prevErrors,
          {
            id: Date.now() + Math.random(),
            message: `Upload failed for ${fileObj.name}: ${err.message}`,
          },
        ]);
      });
  });
};

  const handleRetry = (fileName) => {
    setUploadProgress((prev) => ({ ...prev, [fileName]: 0 }));
    handleUpload();
  };

  const handleSnackbarClose = (id) => {
    setErrorMessages((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <Layout>
      <Box p={2}>
        <Typography variant="h5" gutterBottom>
          Drag and Drop File Upload
        </Typography>

        <Box
          {...getRootProps()}
          sx={{
            border: "2px dashed #bdbdbd",
            borderRadius: "12px",
            padding: "36px 32px",
            textAlign: "center",
            cursor: "pointer",
            mb: 2,
            backgroundColor: "#fff",
            width: 500,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxShadow: 2,
            mx: "auto", // centers horizontally
            mt: 6
          }}
        >
          <input {...getInputProps()} />
          <CloudUploadIcon sx={{ fontSize: 48, color: "#1976d2", mb: 1 }} />
          <Typography>
            Drag and drop files here, or click to select files
          </Typography>
          <Typography variant="caption">
            (Accepted formats: PDF, TXT, DOCX, PPTX, XLSX. Max size: 50MB)
          </Typography>
        </Box>

        <Button
          variant="contained"
          sx={{
            backgroundColor: "#cc0000",
            mb: 2,
            "&:hover": { backgroundColor: "#a80000" },
          }}
          onClick={handleUpload}
          disabled={files.length === 0}
        >
          Upload Files
        </Button>

        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Filename</TableCell>
                <TableCell>File Type</TableCell>
                <TableCell>File Size (MB)</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {files.map((fileObj, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <TextField
                      variant="outlined"
                      size="small"
                      fullWidth
                      value={fileObj.name}
                      onChange={(e) => {
                        const newFiles = [...files];
                        newFiles[index].name = e.target.value;
                        setFiles(newFiles);
                      }}
                    />
                  </TableCell>
                  <TableCell>{fileObj.type}</TableCell>
                  <TableCell>{(fileObj.size / (1024 * 1024)).toFixed(2)}</TableCell>
                  <TableCell>
                    {uploadProgress[fileObj.name] === 100 ? (
                      <Typography variant="body2" color="green">
                        Upload Complete
                      </Typography>
                    ) : (
                      <>
                        <LinearProgress
                          variant="determinate"
                          value={uploadProgress[fileObj.name] || 0}
                          sx={{ mb: 1 }}
                        />
                        <Button variant="text" onClick={() => handleRetry(fileObj.name)}>
                          Retry
                        </Button>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {errorMessages.map((error, index) => (
          <Snackbar
            key={error.id}
            open={true}
            autoHideDuration={6000}
            onClose={() => handleSnackbarClose(error.id)}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
            sx={{ top: `${8 + index * 60}px !important` }}
          >
            <Alert onClose={() => handleSnackbarClose(error.id)} severity="error">
              {error.message}
            </Alert>
          </Snackbar>
        ))}
      </Box>
    </Layout >
  );
}

export default UploadComponent;
