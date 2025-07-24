import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import HomePage from "./components/HomePage"; // ✅ New homepage
import UploadComponent from "./features/";     // ✅ Upload page
import AdminPage from "./components/AdminPage.js";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />          {/* ✅ Home Page */}
        <Route path="/upload" element={<UploadComponent />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}

export default App;

