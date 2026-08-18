import React from 'react'
import "./footer.css"
import { FaLinkedin } from "react-icons/fa";
import {
  AiFillFacebook,
  AiFillTwitterSquare,
  AiFillInstagram,
} from "react-icons/ai";

const footer = () => {
  return (
    <>
       <footer>
      <div className="footer-content">
        <p>
          &copy; 2024 Your Learning Platform. All rights reserved. <br /> Made
          by ❤️ <a href="https://hannanraza.netlify.app/">Hannan Raza</a>
        </p>
        <div className="social-links">
        <a href="">
            <FaLinkedin />
          </a>
          <a href="">
            <AiFillFacebook />
          </a>
          
          <a href="">
            <AiFillInstagram />
          </a>
        </div>
      </div>
    </footer>
    </>
  )
}

export default footer
