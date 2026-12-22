import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "../home/HomePage";
import About from "../about/About";
import App from "../../App";
import Portfolio from "../portfolio/Portfolio";
import Contact from "../Contact/Contact";
function AppLayout() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<About />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default AppLayout;
