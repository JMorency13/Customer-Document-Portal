import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./components/HomePage";
import UploadComponent from "./features/";  
import AdminPage from "./components/AdminPage.js";
import PrivateRoute from "./components/PrivateRoute";
import ViewFilesSection from "./components/viewfile";
import AdminRoute from "./components/AdminRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/upload" element={<PrivateRoute> <UploadComponent /> </PrivateRoute>} />
        <Route path="/admin" element={<AdminRoute> <AdminPage /> </AdminRoute>} />
        <Route path="/view" element={<PrivateRoute> <ViewFilesSection /> </PrivateRoute>} />
      </Routes>
    </Router>
  );
}

