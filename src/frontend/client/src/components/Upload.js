import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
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
import { uploadDocument } from "../utils/services";

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ACCEPTED_FORMATS = [
  "application/pdf",
  "text/plain",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // DOCX
  "application/vnd.openxmlformats-officedocument.presentationml.presentation", // PPTX
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // XLSX
];

function FileUpload(props) {
  // const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [errorMessages, setErrorMessages] = useState([]);

  const onDrop = (acceptedFiles, rejectedFiles) => {
    const validFiles = [];
    const errors = [];

    rejectedFiles.forEach((file) => {
      if (file.errors[0].code === "file-too-large") {
        errors.push({
          id: Date.now() + Math.random(),
          message: `File ${file.file.name} exceeds the 50MB limit.`,
        });
      } else {
        errors.push({
          id: Date.now() + Math.random(),
          message: `File ${file.file.name} is not a supported format.`,
        });
      }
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
      setErrorMessages((prevErrors) => [...prevErrors, ...errors]);
    }

    props?.setFiles((prevFiles) => [...prevFiles, ...validFiles]);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: ACCEPTED_FORMATS.join(","),
    maxSize: MAX_FILE_SIZE,
  });
 
  const handleUpload = () => {
  props?.files.forEach((fileObj, index) => {
    const formData = new FormData();
    formData.append('file', fileObj.file);

    fetch('http://localhost:5000/documents/upload', {
      method: 'POST',
      body: formData,
    })
      .then(res => res.json())
      .then(data => {
        setUploadProgress((prevProgress) => ({
          ...prevProgress,
          [fileObj.name]: 100,
        }));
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
    setUploadProgress((prevProgress) => ({
      ...prevProgress,
      [fileName]: 0,
    }));
    handleUpload();
  };

  const handleSnackbarClose = (id) => {
    setErrorMessages((prevErrors) =>
      prevErrors.filter((error) => error.id !== id)
    );
  };

  return (
    <Box p={2}>
      <Typography variant="h5" gutterBottom>
        Drag and Drop File Upload
      </Typography>
      <Box
        {...getRootProps()}
        sx={{
          border: "2px dashed #ccc",
          borderRadius: "8px",
          padding: "20px",
          textAlign: "center",
          cursor: "pointer",
          mb: 2,
        }}
      >
        <input {...getInputProps()} />
        <Typography>
          Drag and drop files here, or click to select files
        </Typography>
        <Typography variant="caption">
          (Accepted formats: PDF, TXT, DOCX, PPTX, XLSX. Max size: 50MB)
        </Typography>
      </Box>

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
            {props?.files.map((fileObj, index) => (
              <TableRow key={index}>
                <TableCell>
                  <TextField
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={fileObj.name}
                    onChange={(e) => {
                      const newFiles = [...props?.files];
                      newFiles[index].name = e.target.value;
                      props?.setFiles(newFiles);
                    }}
                  />
                </TableCell>
                <TableCell>{fileObj.type}</TableCell>
                <TableCell>
                  {(fileObj.size / (1024 * 1024)).toFixed(2)}
                </TableCell>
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
                      <Button
                        variant="text"
                        onClick={() => handleRetry(fileObj.name)}
                      >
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
          sx={{
            top: `${8 + index * 60}px !important`, // Adjust vertical spacing dynamically
          }}
        >
          <Alert onClose={() => handleSnackbarClose(error.id)} severity="error">
            {error.message}
          </Alert>
        </Snackbar>
      ))}
    </Box>
  );
}

export default FileUpload;

