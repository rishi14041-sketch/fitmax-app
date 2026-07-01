import React, { useState, useEffect } from "react";
import { FaHome, FaCalculator, FaAppleAlt, FaDumbbell, FaChartBar, FaComments, FaUser, FaInfoCircle, FaClipboardList } from "react-icons/fa";

import Home from "./pages/Home.jsx";
import Calculator from "./pages/Calculator.jsx";
import Nutrition from "./pages/Nutrition.jsx";
import Plans from "./pages/Plans.jsx";
import Workouts from "./pages/Workouts.jsx";
import Analytics from "./pages/Analytics.jsx";
import Chat from "./pages/Chat.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Profile from "./pages/Profile.jsx";
import Register from "./pages/Register.jsx";
import "./styles.css";

const menuItems = [
  { label: "Home", key: "home", icon: <FaHome /> },
  { label: "Calculator", key: "calculator", icon: <FaCalculator /> },
  { label: "Nutrition", key: "nutrition", icon: <FaAppleAlt /> },
  { label: "Plans", key: "plans", icon: <FaClipboardList /> },
  { label: "Workouts", key: "workouts", icon: <FaDumbbell /> },
  { label: "Insights", key: "analytics", icon: <FaChartBar /> },
  { label: "Chat", key: "chat", icon: <FaComments /> },
  { label: "Profile", key: "profile", icon: <FaUser /> },
  { label: "About", key: "about", icon: <FaInfoCircle /> },
];

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("fitmax_user");
    return u ? JSON.parse(u) : null;
  });
  const [showRegister, setShowRegister] = useState(false);

  const handlePageChange = (key) => {
    setActivePage(key);
    setMenuOpen(false);
  };
  const handleRegister = (userObj) => {
    setUser(userObj);
    localStorage.setItem("fitmax_user", JSON.stringify(userObj));
    setShowRegister(false);
    setActivePage("home");
  };
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("fitmax_user");
    setActivePage("home");
  };

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);



  const renderPage = () => {
    if (!user && !showRegister) {
      return (
        <section className="auth-panel">
          <h2>Welcome to Fitmax!</h2>
          <button className="btn-primary" onClick={() => setShowRegister(true)}>Register</button>
        </section>
      );
    }
    if (showRegister) {
      return <Register onRegister={handleRegister} />;
    }
    switch (activePage) {
      case "calculator":
        return <Calculator />;
      case "nutrition":
        return <Nutrition />;
      case "plans":
        return <Plans />;
      case "workouts":
        return <Workouts />;
      case "analytics":
        return <Analytics />;
      case "chat":
        return <Chat />;
      case "profile":
        return <Profile user={user} />;
      case "about":
        return <About />;
      default:
        return <Home user={user} onNavigate={handlePageChange} />;
    }
  };

  return (
    <div className="app-shell">
      <div className="app-wrapper app-expanded">
        <header className="site-header">
          <div className="brand-panel">
            <div className="brand-logo" style={{display:'flex',alignItems:'center',gap:8}}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="18" fill="#38bdf8"/>
                <path d="M11 25L18 11L25 25" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="18" cy="23" r="2" fill="#fff"/>
              </svg>
              <span className="logo-mark">FM</span>
              <span className="logo-text">FITMAX</span>
            </div>
            <p className="brand-tag">The complete companion for fitness, nutrition, and high-performance energy.</p>
          </div>

          <nav className="site-nav" style={{marginTop: 24}}>
            {user && menuItems.map((item) => (
              <button
                key={item.key}
                className={`nav-link ${activePage === item.key ? "active" : ""}`}
                onClick={() => handlePageChange(item.key)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginRight: 12, background: 'none', border: 'none', color: '#38bdf8', padding: '8px 16px', fontSize: '1rem', cursor: 'pointer' }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            {user && <button className="nav-link" onClick={handleLogout} style={{background:'none',border:'none',color:'#f87171',padding:'8px 16px',fontSize:'1rem',cursor:'pointer'}}>Logout</button>}
          </nav>
        </header>

        <main className="page-content">{renderPage()}</main>
      </div>
    </div>
  );
}
