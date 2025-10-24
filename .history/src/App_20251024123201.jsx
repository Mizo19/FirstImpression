import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HostView from "./HostView";
import JoinView from "./JoinView";

export default function App() {
  return (
  

    <BrowserRouter>
    

<h1 style={{ textAlign: "center" }}>Hello from React ✅</h1>;
      <Routes>
        <Route path="/" element={<HostView />} />
        <Route path="/join" element={<JoinView />} />
      </Routes>
    </BrowserRouter>
  );
}

