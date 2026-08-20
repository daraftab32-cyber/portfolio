import "./../styles/Contact.css";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Contact Me
        </motion.h2>

        <div className="contact-wrapper">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <h3>Let's Work Together 🚀</h3>

            <p>
              Have a project or job opportunity? Feel free to contact me.
            </p>

            <div className="info-item">
              <FaEnvelope />
              <span>billudar142@gmail.com</span>
            </div>

            <div className="info-item">
              <FaPhoneAlt />
              <span>+91 9149592265</span>
            </div>

            <div className="info-item">
              <FaMapMarkerAlt />
              <span>India</span>
            </div>

            <div className="social-links">
              <a href="#"><FaGithub /></a>
              <a href="#"><FaLinkedin /></a>
            </div>

          </motion.div>

          <motion.form
  className="contact-form"
  action="https://formsubmit.co/billudar142@gmail.com"
  method="POST"
  initial={{ opacity: 0, x: 80 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>

  {/* Hidden Fields */}
  <input type="hidden" name="_captcha" value="false" />
  <input type="hidden" name="_subject" value="New Portfolio Contact" />
  <input
    type="hidden"
    name="_next"
    value="http://localhost:5173"
  />

  <input
    type="text"
    name="name"
    placeholder="Your Name"
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Your Email"
    required
  />

  <input
    type="text"
    name="subject"
    placeholder="Subject"
  />

  <textarea
    name="message"
    rows="6"
    placeholder="Write your message..."
    required
  ></textarea>

  <button type="submit">
    Send Message
  </button>

</motion.form>

        </div>

      </div>
    </section>
  );
}

export default Contact;