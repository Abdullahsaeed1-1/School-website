// App.jsx - UPDATED VERSION WITH PRIVACY POLICY
import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer"; // ✅ FOOTER IMPORT KARO

// Import ALL pages
import Home from "./pages/Home";
import Home1 from "./pages/home1";
import AboutPage from "./pages/AboutPage";
import CampusAdmissionsPage from "./pages/CampusAdmissionsPage";
import CampusPage from "./pages/CampusPage";
import AcademicsPage from "./pages/AcademicsPage";
import PrivacyPolicy from "./pages/PrivacyPolicy"; // ✅ PRIVACY POLICY IMPORT
import FAQs from "./pages/FAQs"; // ✅ PRIVACY POLICY IMPORT

// Placeholder for Contact
const ContactPage = () => (
  <div className="min-h-screen flex items-center justify-center py-20">
    <div className="text-center">
      <h1 className="text-4xl text-secondary mb-4">Contact Page</h1>
      <p className="text-gray-300">Coming Soon</p>
    </div>
  </div>
);

// Header wrapper component that conditionally shows header
const AppLayout = ({ children }) => {
  const location = useLocation();
  const showHeader = !["/", "/home1"].includes(location.pathname);
  // const showFooter = !["/", "/home1"].includes(location.pathname); // Footer bhi same pages main show hoga
  
  return (
    <div className="min-h-screen w-full flex flex-col bg-primary text-light font-body">
      {showHeader && <Header />}
      <main className={`flex-grow ${showHeader ? 'pt-16 md:pt-20' : ''}`}>
        {children}
      </main>
      {/* {showFooter && <Footer />} ✅ FOOTER ADD KARO */}
    </div>
  );
};

// ALTERNATIVE: Simple Layout jo har page ke liye header aur footer show kare
const DefaultLayout = ({ children }) => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-primary text-light font-body">
      <Header />
      <main className="flex-grow pt-16 md:pt-20">
        {children}
      </main>
    </div>
  );
};

// OPTION 2: Agar Home pages par bhi Footer chahiye
const AppLayoutWithFooter = ({ children }) => {
  const location = useLocation();
  const showHeader = !["/", "/home1"].includes(location.pathname);
  
  return (
    <div className="min-h-screen w-full flex flex-col bg-primary text-light font-body">
      {showHeader && <Header />}
      <main className={`flex-grow ${showHeader ? 'pt-16 md:pt-20' : ''}`}>
        {children}
      </main>
      {/* Footer har page par show hoga */}
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* OPTION 1: Home pages without header/footer */}
        <Route path="*" element={
          <AppLayout>
            <Routes>
              {/* Home pages WITHOUT header */}
              <Route path="/" element={<Home />} />
              <Route path="/home1" element={<Home1 />} />
              
              {/* All other pages WITH header & Privacy Policy */}
              <Route path="/aboutpage" element={<AboutPage />} />
              <Route path="/campuspage" element={<CampusPage />} />
              <Route path="/campusadmissionspage" element={<CampusAdmissionsPage />} />
              <Route path="/academicspage" element={<AcademicsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacypolicy" element={<PrivacyPolicy />} /> {/* ✅ PRIVACY POLICY ROUTE */}
              <Route path="/faqs" element={<FAQs />} /> {/* ✅ PRIVACY POLICY ROUTE */}
              
              {/* Alternative paths */}
              <Route path="/academics" element={<AcademicsPage />} />
              <Route path="/admissions" element={<CampusAdmissionsPage />} />
              <Route path="/privacy" element={<PrivacyPolicy />} /> {/* ✅ SHORT PATH */}
              
              {/* 404 Page */}
              <Route path="*" element={
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-5xl text-secondary mb-4">404</h1>
                    <p className="text-gray-300">Page Not Found</p>
                  </div>
                </div>
              } />
            </Routes>
          </AppLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;