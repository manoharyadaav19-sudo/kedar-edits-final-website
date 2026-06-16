"use client";

import { useCallback, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import PersonalBranding from "./components/PersonalBranding";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import AuthModal from "./components/AuthModal";
import { useScrollSpy } from "./hooks/useScrollSpy";
import { useTheme } from "./hooks/useTheme";
import { NAV_SECTIONS } from "./lib/constants";

export default function Home() {
  const { darkMode, toggleDarkMode } = useTheme();
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState("login");

  const sectionIds = useMemo(
    () => NAV_SECTIONS.map((section) => section.id),
    []
  );
  const activeSection = useScrollSpy(sectionIds);

  const handleOpenAuth = useCallback((tab = "login") => {
    setAuthTab(tab);
    setAuthOpen(true);

    console.log("authopen should be true");
  }, []);

  const handleCloseAuth = useCallback(() => {
    setAuthOpen(false);
  }, []);

  return (
    <>
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        onOpenAuth={handleOpenAuth}
        activeSection={activeSection}
      />

      <main className="min-h-screen bg-background text-foreground">
        <Hero />
        <Portfolio />
        <PersonalBranding />
        <Reviews onOpenAuth={handleOpenAuth} />
        <Contact />
      </main>

      <Footer />
      <FloatingButtons />

      <AuthModal
        isOpen={authOpen}
        onClose={handleCloseAuth}
        defaultTab={authTab}
      />
    </>
  );
}
