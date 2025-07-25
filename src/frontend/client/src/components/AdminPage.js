import React, { useEffect, useState } from "react";
import {
  Typography,
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Layout from "../components/Layout";

const AdminPage = () => {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/documents/metadata", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setDocuments(data))
      .catch(() => setDocuments([]));
  }, []);

  // Preview handler: fetch SAS URL and open in new tab
  const handlePreview = async (blobName) => {
    try {
      const res = await fetch(`http://localhost:5000/documents/download/${blobName}`, {
        credentials: "include",
      });
      const data = await res.json();
      window.open(data.downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      alert("Failed to fetch preview link.");
    }
  };

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ pt: 6, pb: 10 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Admin Dashboard: Uploaded Documents
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
          Review all uploaded files across the system.
        </Typography>

        <TableContainer component={Paper} elevation={2}>
          <Table>
            <TableHead sx={{ backgroundColor: "#cc0000" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff", fontWeight: 600 }}>File Name</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 600 }}>Uploaded By</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 600 }}>Date</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 600 }} align="right">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {documents.map((doc, idx) => (
                <TableRow key={idx}>
                  <TableCell>{doc.fileName}</TableCell>
                  <TableCell>{doc.uploaderId || "Unknown"}</TableCell>
                  <TableCell>
                    {doc.uploadTime
                      ? new Date(doc.uploadTime).toLocaleDateString()
                      : "Unknown"}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      onClick={() => handlePreview(doc.blobName)}
                      color="primary"
                    >
                      <VisibilityIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {documents.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No documents found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Layout>
  );
};

export default AdminPage;