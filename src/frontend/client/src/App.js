import React from "react";
import { Router, Routes, Route } from "react-router-dom";
import "./App.css";
import UploadComponent from "./features";
import ViewFiles from "./features/ViewFile"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UploadComponent />} />
        <Route path="/view" element={<ViewFiles />} />
      </Routes>
    </Router>
  );
}

export default App;

