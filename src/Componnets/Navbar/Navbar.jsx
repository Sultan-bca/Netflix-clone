import React from "react";
import logo from "../../assets/logo.svg";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <span>
        <img src={logo} width="53" alt="Netflix Logo" />
      </span>

      <div>
        <select>
          <option>English</option>
          <option>Hindi</option>
        </select>
       

<Link to="/signup">
  <button className="btn btn-red-sm">Sign In</button>
</Link>

      </div>
    </nav>
  );
};

export default Navbar;
