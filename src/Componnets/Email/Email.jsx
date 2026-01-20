import React from 'react'
import "./Email.css";
const Email = () => {
  return (
    <>
      <section className="section4">
      <h2 className="ba">
        Ready to watch? Enter your email to create or restart your membership.
      </h2>

      <div className="email">
        <input type="text" placeholder="Email address" />
        <button className="btn-red">Get Started</button>
      </div>
    </section>
    
    </>
  )
}

export default Email

