import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import HowAutomationWorks from "./pages/HowAutomationWorks";
import Security from "./pages/Security";
import MeetTheFounders from "./pages/MeetTheFounders";
import BookADemo from "./pages/BookADemo";
import Demo from "./pages/Demo";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivateWealthClock from "./pages/clients/privatewealthlawinc/PrivateWealthClock";

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

function App() {
    return (
        <>
            <ScrollToTop />
            <Routes>
                {/* Demo — standalone page with its own header/footer */}
                <Route path="/demo" element={<Demo />} />
                {/* Main site inside Layout */}
                <Route path="/" element={<Layout />}>
                    {/* Index route for Home */}
                    <Route index element={<Home />} />
                    {/* Other Page Routes */}
                    <Route path="how-automation-works" element={<HowAutomationWorks />} />
                    <Route path="security" element={<Security />} />
                    <Route path="meet-the-founders" element={<MeetTheFounders />} />
                    <Route path="book-a-demo" element={<BookADemo />} />
                    <Route path="privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="terms-and-conditions" element={<TermsAndConditions />} />
                    <Route path="privatewealthlawinc/clock" element={<PrivateWealthClock />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;
