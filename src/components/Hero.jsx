import "./../styles/Hero.css";
import profile from "../assets/profile.jpeg";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="hello">👋 Hello, I'm</span>

          <h1>
            Bilal <span>Dar</span>
          </h1>

          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              "React Developer",
              2000,
              "Node.js Developer",
              2000,
              "MERN Stack Developer",
              2000,
            ]}
            wrapper="h2"
            repeat={Infinity}
          />

          <p>
            I build modern, responsive and scalable web applications using
            React, Node.js, Express and MongoDB.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn-primary">
              Hire Me
            </a>

            <a href="/resume.pdf" className="btn-secondary">
              Download CV
            </a>
          </div>

          <div className="socials">
            <a href="https://github.com/daraftab32-cyber"><FaGithub /></a>
            <a href="#"><FaLinkedin /></a>
            <a href="#"><FaEnvelope /></a>
          </div>

        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="image-box">
            <img src={profile} alt="Bilal Dar" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;