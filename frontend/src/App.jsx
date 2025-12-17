import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./Home";
import SignIn from "./SignIn";
import Register from "./Register";
import { BrowserRouter, Routes, Route } from "react-router";
import DashBoard from "./DashBoard";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<SignIn />} path="/auth/signIn" />
          <Route element={<Register />} path="/auth/register" />
          <Route element={<DashBoard />} path="/dashboard" />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
