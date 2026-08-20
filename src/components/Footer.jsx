import "./../styles/Footer.css";
import { FaArrowUp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <p>
        © 2026 Bilal Dar. All Rights Reserved.
      </p>

      <a href="#home" className="top-btn">
        <FaArrowUp />
      </a>

    </footer>
  );
}

export default Footer;