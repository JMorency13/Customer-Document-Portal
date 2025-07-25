import React, { useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Tooltip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import Layout from "./Layout";

function ViewFilesSection({ files, setFiles }) {
  const handleDelete = (index) => {
    const updatedFiles = [...files];
    updatedFiles?.splice(index, 1);
    setFiles(updatedFiles);
  };
  useEffect(() => {

    fetch('http://localhost:5000/documents/metadata', {
      method: 'GET'
    })
      .then((res) => res.json())
      .then((data) => {
        setFiles(data);
      })
      .catch((err) => {
        console.error("Error fetching metadata:", err);
      });

  }, [])
  const handleRename = (index, newName) => {
    const updatedFiles = [...files];
    updatedFiles[index].name = newName;
    setFiles(updatedFiles);
  };
  const handleView = (fileObj) => {
    const fileURL = URL.createObjectURL(fileObj.file);
    window.open(fileURL, "_blank"); // Opens the file in a new tab
  };

  const handleEdit = (index) => {
    // You can customize this to open a modal or toggle edit mode
    console.log("Edit clicked for file:", files[index]);
  };


  return (
    <Layout>
      <Box p={2}>
        <Typography variant="h5" gutterBottom>
          Uploaded Files
        </Typography>
        {files?.length === 0 ? (
          <Typography>No files uploaded yet.</Typography>
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Filename</TableCell>
                  <TableCell>File Type</TableCell>
                  <TableCell>File Size (MB)</TableCell>
                  <TableCell>Upload Time</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {files?.map((fileObj, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <TextField
                        variant="outlined"
                        size="small"
                        value={fileObj.name}
                        onChange={(e) => handleRename(index, e.target.value)}
                      />
                    </TableCell>
                    <TableCell>{fileObj.type}</TableCell>
                    <TableCell>{(fileObj.size / (1024 * 1024)).toFixed(2)}</TableCell>
                    <TableCell>
                      {fileObj.uploadTime
                        ? fileObj.uploadTime
                        : new Date().toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Tooltip title="View">
                        <IconButton onClick={() => handleView(fileObj)}>
                          <VisibilityIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit">
                        <IconButton onClick={() => handleEdit(index)}>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Download">
                        <IconButton
                          component="a"
                          href={URL.createObjectURL(fileObj.file)}
                          download={fileObj.name}
                        >
                          <DownloadIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton onClick={() => handleDelete(index)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>

                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </Layout>
  );
}

export default ViewFilesSection;
