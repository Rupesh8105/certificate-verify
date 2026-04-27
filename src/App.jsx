import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Verify from "./pages/verify";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Verify />} />
      </Routes>
    </BrowserRouter>
  );
}