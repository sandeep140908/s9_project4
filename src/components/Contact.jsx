import { Link, useLocation } from "react-router-dom";
import React from "react";
import "./styles.css";

function Contact() {
  const location = useLocation();

  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="contact-container">
        <div className="contact-card">

          <img src="/src/assets/comicfigure.jpg" alt="Student" className="profile-pic" />

          <h2>Sandeep</h2>
          <p className="student-id">University ID: 2500080219</p>

          <div className="info">
            <p><b>University:</b> KL University</p>
            <p><b>Department:</b>{location.state?.course}</p>
            <p><b>Email:</b> sandeep1212n@gmail.com</p>
            <p><b>Phone:</b> +91 7036361456</p>
            <p><b>Address:</b>Vijayawada, guntur, mangalagiri</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Contact;
