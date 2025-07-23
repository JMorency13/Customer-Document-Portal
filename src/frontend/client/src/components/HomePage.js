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
    return (
        <Box sx={{ backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
            {/* Header */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    px: 4,
                    py: 2,
                    backgroundColor: "#fff",
                    borderBottom: "3px solid #cc0000",
                }}
            >
                <Box display="flex" alignItems="center">
                    <img src="/Logo.png" alt="Ryder" style={{ height: 48, marginRight: 12 }} />
                    <Typography variant="h6" color="black" fontWeight={600}>
                        RyderDocs
                    </Typography>
                </Box>
                <Box>
                    <Button href="/" sx={{ mx: 1 }}>Home</Button>
                    <Button href="/upload" sx={{ mx: 1 }}>Upload</Button>
                    <Button href="/view" sx={{ mx: 1 }}>View Files</Button>
                    <Button
                        href="http://localhost:5000/signin"
                        variant="outlined"
                        sx={{
                            mx: 1,
                            borderColor: "#cc0000",
                            color: "#cc0000",
                            "&:hover": {
                                backgroundColor: "#cc0000",
                                color: "#fff",
                            },
                        }}
                    >
                        Sign In
                    </Button>
                </Box>
            </Box>

            {/* Hero Section */}
            <Container maxWidth="md" sx={{ mt: 10, textAlign: "center" }}>
                <Typography variant="h3" fontWeight={700} color="black" gutterBottom>
                    Welcome to RyderDocs!
                </Typography>
                <Typography variant="h6" color="gray" sx={{ mb: 4 }}>
                    Ryder's one stop shop to securely upload and manage business-critical documents.
                </Typography>
                <Button
                    variant="contained"
                    size="large"
                    href="/upload"
                    sx={{
                        backgroundColor: "#cc0000",
                        "&:hover": { backgroundColor: "#a80000" },
                    }}
                >
                    Upload My Documents
                </Button>
            </Container>

            {/* Info Cards Section */}
            \{/* Info Cards Section */}
            <Container maxWidth="lg" sx={{ mt: 8 }}>
                <Grid
                    container
                    spacing={6.5}
                    justifyContent="center"
                    alignItems="stretch"
                >
                    {[
                        {
                            title: "Upload Documents",
                            desc: "Quickly upload required documents in various formats.",
                        },
                        {
                            title: "Secure Storage",
                            desc: "Your data is encrypted and stored securely.",
                        },
                        {
                            title: "View Files",
                            desc: "Easily track, rename, or re-download previously uploaded files.",
                        },
                    ].map((item, i) => (
                        <Grid item xs={12} sm={6} md={4} key={i}>
                            <Card
                                sx={{
                                    height: "100%",
                                    boxShadow: 3,
                                    textAlign: "center",
                                    p: 2,
                                    borderRadius: 3,
                                }}
                            >
                                <CardContent>
                                    <Typography variant="h6" fontWeight={600} gutterBottom>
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