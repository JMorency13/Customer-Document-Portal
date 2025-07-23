import React from "react";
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

function ViewFilesSection({ files, setFiles }) {
  const handleDelete = (index) => {
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setFiles(updatedFiles);
  };

  const handleRename = (index, newName) => {
    const updatedFiles = [...files];
    updatedFiles[index].name = newName;
    setFiles(updatedFiles);
  };

  return (
    <Box p={2}>
      <Typography variant="h5" gutterBottom>
        Uploaded Files
      </Typography>
      {files.length === 0 ? (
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
              {files.map((fileObj, index) => (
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
  );
}

export default ViewFilesSection;
