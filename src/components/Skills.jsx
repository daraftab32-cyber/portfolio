import "./../styles/Skills.css";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import { SiExpress, SiMongodb } from "react-icons/si";

const skills = [
  { icon: <FaHtml5 />, name: "HTML", level: "95%" },
  { icon: <FaCss3Alt />, name: "CSS", level: "92%" },
  { icon: <FaJs />, name: "JavaScript", level: "90%" },
  { icon: <FaReact />, name: "React", level: "90%" },
  { icon: <FaNodeJs />, name: "Node.js", level: "88%" },
  { icon: <SiExpress />, name: "Express.js", level: "85%" },
  { icon: <SiMongodb />, name: "MongoDB", level: "85%" },
  { icon: <FaGitAlt />, name: "Git", level: "85%" },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          My Skills
        </motion.h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <div className="skill-icon">{skill.icon}</div>

              <div className="skill-header">
                <span>{skill.name}</span>
                <span>{skill.level}</span>
              </div>

              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: skill.level }}
                ></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;