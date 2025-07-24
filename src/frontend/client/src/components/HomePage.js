import React from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

const HomePage = () => {
  const cardData = [
    {
      title: "Upload Documents",
      desc: "Quickly upload required documents in various formats.",
      img: "", // 🔁 Replace with your image path or URL
    },
    {
      title: "Secure Storage",
      desc: "Your data is encrypted and stored securely.",
      img: "/images/secure-icon.png", // 🔁 Replace with your image path or URL
    },
    {
      title: "View Files",
      desc: "Easily track, rename, or re-download previously uploaded files.",
      img: "/images/view-icon.png", // 🔁 Replace with your image path or URL
    },
  ];

  return (
    <Box sx={{ backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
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
          <Button href="/view" color="inherit">View Files</Button>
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

      {/* Hero Section */}
      <Container maxWidth="md" sx={{ mt: 12, textAlign: "center" }}>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          Welcome to RyderDocs!
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Ryder's one-stop shop to securely upload and manage business-critical documents.
        </Typography>
        <Button
          variant="contained"
          size="large"
          href="/upload"
          sx={{
            backgroundColor: "#cc0000",
            px: 5,
            py: 1.5,
            fontSize: "1rem",
            borderRadius: 2,
            "&:hover": { backgroundColor: "#a80000" },
          }}
        >
          Upload My Documents
        </Button>
      </Container>

      {/* Info Cards Section */}
      <Container maxWidth="lg" sx={{ mt: 10, pb: 12 }}>
        <Grid container spacing={6} justifyContent="center">
          {cardData.map((item, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Card
                sx={{
                  height: "100%",
                  p: 3,
                  borderRadius: 4,
                  textAlign: "center",
                  boxShadow: 2,
                  maxWidth: 320,
                  margin: "0 auto",
                }}
              >
                <CardContent>
                  <img
                    src={item.img}
                    alt={item.title}
                    style={{
                      height: 64,
                      marginBottom: 16,
                      objectFit: "contain",
                    }}
                  />
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography color="text.secondary">{item.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default HomePage;
