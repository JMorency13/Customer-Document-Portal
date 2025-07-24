import React from 'react';
import { Button, Typography, Box} from "@mui/material";
import FileUpload from "../components/Upload";
import { useState } from "react";

function UploadComponent() {
  const [openUpload, setOpenUpload] = useState(false);

  const [files, setFiles] = useState([]);
  const handleDocUpload = () => {
    setOpenUpload(!openUpload);
  };


  return (
    <div className="App">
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
          <Button onClick={handleDocUpload} sx={{ mx: 1 }}>Upload</Button>
          <Button href="/view" sx={{ mx: 1 }}>View Files</Button>
        </Box>
      </Box>

      {openUpload && <FileUpload files={files} setFiles={setFiles} />}

    </div>
  );
}

export default UploadComponent;

