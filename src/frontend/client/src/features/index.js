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
     

      <FileUpload files={files} setFiles={setFiles} />

    </div>
  );
}

export default UploadComponent;

