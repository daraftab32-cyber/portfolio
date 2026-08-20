import "./../styles/About.css";
import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaProjectDiagram, FaMapMarkerAlt } from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>About Me</h2>

          <p className="about-text">
            I'm Bilal Dar, a passionate Full Stack Developer who enjoys building
            fast, responsive and modern web applications using the MERN Stack.
            I love solving real-world problems through clean code and intuitive
            user experiences.
          </p>

          <div className="about-grid">

            <div className="about-card">
              <FaLaptopCode />
              <h3>Full Stack</h3>
              <p>React, Node.js, Express & MongoDB</p>
            </div>

            <div className="about-card">
              <FaProjectDiagram />
              <h3>Projects</h3>
              <p>Portfolio, CRM & FindSpare</p>
            </div>

            <div className="about-card">
              <FaCode />
              <h3>Clean Code</h3>
              <p>Modern UI with scalable architecture.</p>
            </div>

            <div className="about-card">
              <FaMapMarkerAlt />
              <h3>Location</h3>
              <p>India</p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default About;