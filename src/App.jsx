import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UploadForm from "./components/UploadForm";
import VerifyPage from "./components/VerifyPage";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<UploadForm />} />
      <Route path="/verify/:hash" element={<VerifyPage />} />
    </Routes>
  </BrowserRouter>
);

export default App;
