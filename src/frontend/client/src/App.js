import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import HomePage from "./components/HomePage"; // ✅ New homepage
import UploadComponent from "./features";     // ✅ Upload page

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />          {/* ✅ Home Page */}
        <Route path="/upload" element={<UploadComponent />} />
      </Routes>
    </Router>
  );
}

export default App;

