import React from 'react';
import { Button } from "@mui/material";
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
      <div style={{ padding: "10px" }}>

        <Button style={{ color: "white", backgroundColor: "red" }} variant="contained" onClick={handleDocUpload}>
          Upload
        </Button>
        
          </div>

      {openUpload && <FileUpload files={files} setFiles={setFiles} />}

    </div>
  );
}

export default UploadComponent;

