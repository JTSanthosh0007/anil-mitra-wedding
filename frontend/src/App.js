import "@/App.css";
import "lenis/dist/lenis.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Invitation from "@/pages/Invitation";
import RsvpAdmin from "@/pages/RsvpAdmin";

export default function App() {
  return (
    <BrowserRouter basename={process.env.PUBLIC_URL || "/"}>
      <Routes>
        <Route path="/" element={<Invitation />} />
        <Route path="/invitation" element={<Invitation />} />
        <Route path="/rsvps" element={<RsvpAdmin />} />
      </Routes>
      <Toaster position="top-center" richColors />
    </BrowserRouter>
  );
}
