import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Componnets/Navbar/Navbar";
import Home from "./Componnets/Home/Home";
import Trending from "./Componnets/Trending/Trending";
import Reason from "./Componnets/Reason/Reason";
import Faq from "./Componnets/Faq/Faq";
import Footer from "./Componnets/Footer/Footer";
import Email from "./Componnets/Email/Email";
import Signup from "./Componnets/Signup/Signup";

/* ---------- HOME PAGE ---------- */
const HomePage = () => {
  return (
    <>
      <Navbar />
      <Home />
      <Trending />
      <Reason />
      <Faq />
      <Email />
      <Footer />
    </>
  );
};

function App() {
  return (
    <BrowserRouter>

      {/* Netflix background wrapper */}
      <div className="netflix-bg">

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;
