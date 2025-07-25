import FileUpload from "../components/Upload";
import { useState } from "react";
import ViewFilesSection from "../components/viewfile";


function UploadComponent() {
  const [openUpload, setOpenUpload] = useState(false);

  const [files, setFiles] = useState([]);
  const handleDocUpload = () => {
    setOpenUpload(!openUpload);
  };


  return (
    <div className="App">
      <FileUpload files={files} setFiles={setFiles} />
      <ViewFilesSection files={files} setFiles={setFiles} />
    </div>
  );
}

export default UploadComponent;