import React from "react";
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

const mockDocuments = [
  {
    id: 1,
    fileName: "contract_q2.pdf",
    uploadedBy: "john.doe@ryder.com",
    uploadDate: "2025-07-20",
    fileUrl: "/documents/contract_q2.pdf",
  },
  {
    id: 2,
    fileName: "invoice_ryder.xlsx",
    uploadedBy: "jane.smith@ryder.com",
    uploadDate: "2025-07-21",
    fileUrl: "/documents/invoice_ryder.xlsx",
  },
  {
    id: 3,
    fileName: "compliance_form.docx",
    uploadedBy: "admin@ryder.com",
    uploadDate: "2025-07-22",
    fileUrl: "/documents/compliance_form.docx",
  },
];

const AdminPage = () => {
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
              {mockDocuments.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell>{doc.fileName}</TableCell>
                  <TableCell>{doc.uploadedBy}</TableCell>
                  <TableCell>{doc.uploadDate}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      color="primary"
                    >
                      <VisibilityIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {mockDocuments.length === 0 && (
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
