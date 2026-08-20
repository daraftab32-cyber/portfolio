import "./../styles/Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "FindSpare",
      image: "/images/findspare.png",
      description:
        "Car spare parts platform built using React, Node.js, Express and MongoDB with Admin Panel, Product Management and Order System.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      github: "#",
      live: "#",
    },
    {
      title: "CRM System",
      image: "/images/crm.png",
      description:
        "Employee Enquiry Management CRM with HR/Admin dashboard, employee login, enquiry tracking and reporting.",
      tech: ["React", "Node.js", "MongoDB"],
      github: "#",
      live: "#",
    },
    {
      title: "Portfolio Website",
      image: "/images/portfolio.png",
      description:
        "Modern responsive portfolio built with React, Framer Motion and custom animations.",
      tech: ["React", "CSS", "Vite"],
      github: "#",
      live: "#",
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>My Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <img src={project.image} alt={project.title} />

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">
                  {project.tech.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>

                <div className="project-buttons">
                  <a href={project.github}>
                    <FaGithub /> GitHub
                  </a>

                  <a href={project.live}>
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;