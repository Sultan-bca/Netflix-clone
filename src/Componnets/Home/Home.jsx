import bg from "../../assets/bg.jpeg";
import React from 'react'
import "./Home.css"

const Home = () => {
  return (
    <>
        <div className="main" style={{ backgroundImage: `url(${bg})` }}>
      <div className="hero">
        <span>Unlimited movies, TV shows and more</span>
        <span>Starts at ₹149. Cancel at any time.</span>
        <span>
          Ready to watch? Enter your email to create or restart your membership.
        </span>

        <div className="hero-buttons">
          <input type="text" placeholder="Email address" />
          <button className="btn-red">Get Started</button>
        </div>
      </div>
    </div>
    </>
  )
}

export default Home




