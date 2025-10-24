import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HostView from "./HostView";
import JoinView from "./JoinView";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HostView />} />
        <Route path="/join" element={<JoinView />} />
      </Routes>
    </BrowserRouter>
  );
}
