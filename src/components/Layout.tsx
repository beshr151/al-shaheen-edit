import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import StickyCTABar from "./StickyCTABar";
import AIAssistant from "./AIAssistant";
import BackgroundVideo from "./BackgroundVideo";

interface LayoutProps {
  children: React.ReactNode;
  lang?: "ar" | "en";
}

const Layout = ({ children, lang = "ar" }: LayoutProps) => {
  return (
    <div className={`min-h-screen bg-transparent ${lang === "en" ? "font-english" : "font-arabic"}`} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <BackgroundVideo />
      <div className="relative z-10">
        <Navbar lang={lang} />
        <main>
          {children}
        </main>
        <Footer lang={lang} />
        <StickyCTABar lang={lang} />
        <AIAssistant lang={lang} />
      </div>
    </div>
  );
};

export default Layout;