import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

// --- Pages ---
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Solutions from "./pages/Solutions";
import Blogs from "./pages/Blogs";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";

// --- Layout ---
const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/solutions", label: "Solutions" },
    { to: "/careers", label: "Careers" },
    { to: "/blogs", label: "Blogs" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Header */}
      <header className="sticky top-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold text-blue-600">CorpBrand</h1>
          {/* Desktop nav */}
          <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
          {/* Mobile button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2"
          >
            <Menu />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3 }}
            className="bg-white w-64 p-6 flex flex-col space-y-4 shadow-xl"
          >
            <button
              className="self-end mb-4"
              onClick={() => setMobileOpen(false)}
            >
              <X />
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="text-lg font-medium text-gray-700 hover:text-blue-600"
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
          <div
            className="flex-grow"
            onClick={() => setMobileOpen(false)}
          ></div>
        </div>
      )}

      {/* Main */}
      <motion.main
        className="flex-grow"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.main>

      {/* Footer */}
      <footer className="bg-gray-100 text-center p-4 text-gray-600">
        © {new Date().getFullYear()} CorpBrand. All rights reserved.
      </footer>
    </div>
  );
};



// --- App ---
export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}
