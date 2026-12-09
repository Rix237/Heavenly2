import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import WifiZone from "./pages/WifiZone";
import Contact from "./pages/Contact";
import { AuthProvider } from "./contexts/AuthContext";
import RouteMeta from "./components/seo/RouteMeta";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <RouteMeta />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/btp" element={<Services />} />
              <Route path="/wifi-zone" element={<WifiZone />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
