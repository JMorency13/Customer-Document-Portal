import React from "react";
import { Box, Typography, Button } from "@mui/material";

const Layout = ({ children }) => {
  return (
    <Box sx={{ backgroundColor: "transparent", minHeight: "100vh", m: 0, p: 0 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 4,
          py: 2,
          backgroundColor: "#ffffff",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
          borderBottom: "3px solid #cc0000",
        }}
      >
        <Box display="flex" alignItems="center">
          <img src="/Logo.png" alt="Ryder" style={{ height: 48, marginRight: 12 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: "#111" }}>
            RyderDocs
          </Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button href="/" color="inherit">Home</Button>
          <Button href="/upload" color="inherit">Upload</Button>
          <Button href="/admin" color="inherit">View Files</Button>
          <Button
            href="http://localhost:5000/signin"
            variant="outlined"
            sx={{
              borderColor: "#cc0000",
              color: "#cc0000",
              "&:hover": {
                backgroundColor: "#cc0000",
                color: "#ffffff",
              },
            }}
          >
            Sign In
          </Button>
        </Box>
      </Box>

      {/* Page Content */}
      <Box sx={{ p: 0 }}>
        {children}
      </Box>
    </Box>
  );
};

export default Layout;

