import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/navbar/navbar";

import Home from "../pages/home/home";
import Dashboard from "../pages/dashboard/dashboard";
import Profile from "../pages/profile/profile";
import Partidas from "../pages/partidas/partidas";
import Achievements from "../pages/achievements/achievements";

function Router() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/partidas" element={<Partidas />} />
        <Route path="/achievements" element={<Achievements />} />
      </Routes>

    </BrowserRouter>
  );
}

export default Router;