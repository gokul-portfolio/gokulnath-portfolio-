"use client";

import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { useParams } from "next/navigation";
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaPhp,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaServer,
  FaChartLine,
  FaSearch,
  FaExchangeAlt,
  FaMagic,
  FaRegStickyNote,
  FaDatabase,
  FaFigma,
  FaShieldAlt,
  FaDocker,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiZod,
  SiCloudinary,
  SiReacthookform,
  SiRedux,
  SiGooglegemini,
  SiNetlify,
} from "react-icons/si";
import { BsCaretRightFill } from "react-icons/bs";
import { HiArrowRight } from "react-icons/hi";
import projectsContent from "../../content/projects.json";
import Button from "../common/Button";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const techIcons = {
  HTML: <FaHtml5 />,
  HTML5: <FaHtml5 />,
  CSS: <FaCss3Alt />,
  CSS3: <FaCss3Alt />,
  PHP: <FaPhp />,
  JavaScript: <FaJsSquare />,
  Bootstrap: <FaBootstrap />,
  "Bootstrap 5": <FaBootstrap />,
  "Technical SEO": <FaSearch />,
  React: <FaReact />,
  "React.js": <FaReact />,
  "Next.js": <SiNextdotjs />,
  TypeScript: <SiTypescript />,
  "Tailwind CSS": <SiTailwindcss />,
  "Node.js": <FaNodeJs />,
  "Express.js": <FaServer />,
  PostgreSQL: <SiPostgresql />,
  "Prisma ORM": <SiPrisma />,
  "JWT Auth": <FaShieldAlt />,
  "RBAC Security": <FaShieldAlt />,
  Redis: <SiRedis />,
  Zod: <SiZod />,
  Cloudinary: <SiCloudinary />,
  "React Hook Form": <SiReacthookform />,
  "TanStack Table": <FaDatabase />,
  "Redux Toolkit": <SiRedux />,
  "Google Gemini API": <SiGooglegemini />,
  "Tesseract OCR": <FaSearch />,
  Docker: <FaDocker />,
  Recharts: <FaChartLine />,
  PDFKit: <FaRegStickyNote />,
  Netlify: <SiNetlify />,
  MongoDB: <FaDatabase />,
  MySQL: <FaDatabase />,
  Figma: <FaFigma />,
  Laravel: <FaServer />,
  Laraval: <FaServer />,
  Swiper: <FaExchangeAlt />,
  GSAP: <FaMagic />,
  "Google Analytics": <FaChartLine />,
  "Google Search Console": <FaSearch />,
};

const ProjectDetailMain = ({ project: projectProp }) => {
  const { slug } = useParams();
  const leftBoxRef = useRef(null);
  const rightBoxRef = useRef(null);
  const orderedProjects = useMemo(() => sortByOrder(projectsContent.items), []);
  const project = projectProp ?? orderedProjects.find((item) => item.slug === slug);
  const detailCopy = projectsContent.detail;

  const updateStickyOffset = useCallback(() => {
    if (typeof window === "undefined") return;
    const vh = window.innerHeight;

    if (leftBoxRef.current) {
      const leftH = leftBoxRef.current.offsetHeight;
      const leftTop = Math.min(108, vh - leftH - 24);
      leftBoxRef.current.style.setProperty("--sticky-top", `${Math.round(leftTop)}px`);
    }

    if (rightBoxRef.current) {
      const rightH = rightBoxRef.current.offsetHeight;
      const rightTop = Math.min(108, vh - rightH - 24);
      rightBoxRef.current.style.setProperty("--sticky-right-top", `${Math.round(rightTop)}px`);
    }
  }, []);

  useEffect(() => {
    updateStickyOffset();
    window.addEventListener("resize", updateStickyOffset, { passive: true });

    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateStickyOffset);
      if (leftBoxRef.current) ro.observe(leftBoxRef.current);
      if (rightBoxRef.current) ro.observe(rightBoxRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateStickyOffset);
      if (ro) ro.disconnect();
    };
  }, [updateStickyOffset, project?.slug]);

  if (!project) {
    return (
      <section className="notfound-page">
        <div className="notfound-inner">
          <h2 className="notfound-subtitle">{detailCopy.notFoundTitle}</h2>
          <p className="notfound-text">{detailCopy.notFoundText}</p>
          <Button to={detailCopy.notFoundCta.to} icon={<HiArrowRight />}>
            {detailCopy.notFoundCta.label}
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="project-detail">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-5 col-md-5 mt-3">
              <div ref={leftBoxRef} className="project-detail-left sticky-js">
                <img
                  src={resolveImage(project.mainimg)}
                  className="img-fluid"
                  alt={project.title}
                  onLoad={updateStickyOffset}
                />
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="col-lg-7 col-md-7 mt-3">
              <div ref={rightBoxRef} className="project-detail-right">
                <span className="project-tag">{project.projectCategory}</span>

                <h2 className="main-head">{project.title}</h2>

                {project.description && (
                  <p className="para">
                    <BsCaretRightFill /> {project.description}
                  </p>
                )}

                {project.longDescription && (
                  <p className="para">
                    <BsCaretRightFill /> {project.longDescription}
                  </p>
                )}

                {project.objective && (
                  <p className="para">
                    <BsCaretRightFill /> <strong>Objective:</strong> {project.objective}
                  </p>
                )}

                {project.role && (
                  <p className="para">
                    <BsCaretRightFill /> <strong>Role:</strong> {project.role}
                  </p>
                )}

                {project.solution && (
                  <p className="para">
                    <BsCaretRightFill /> <strong>Solution:</strong> {project.solution}
                  </p>
                )}

                {project.targetAudience && (
                  <p className="para">
                    <BsCaretRightFill /> <strong>Target Audience:</strong> {project.targetAudience}
                  </p>
                )}

                {/* META INFO */}
                <div className="project-meta mt-3">
                  <div className="meta-item">
                    <h4>Client</h4>
                    <p>{project.client}</p>
                  </div>

                  <div className="meta-item">
                    <h4>Category</h4>
                    <p>{project.category}</p>
                  </div>

                  <div className="meta-item">
                    <h4>Duration</h4>
                    <p>{project.duration}</p>
                  </div>

                  <div className="meta-item">
                    <h4>Status</h4>
                    <p>{project.status}</p>
                  </div>

                  {project.deployment && (
                    <div className="meta-item">
                      <h4>Deployment</h4>
                      <p>{project.deployment}</p>
                    </div>
                  )}
                </div>

                {/* FEATURES */}
                {project.features && project.features.length > 0 && (
                  <div className="project-features">
                    <h3 className="project-header">Key Features</h3>
                    <ul>
                      {project.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CHALLENGES */}
                {project.challenges && project.challenges.length > 0 && (
                  <div className="project-challenges mt-3">
                    <h3 className="project-header">Challenges</h3>
                    <ul>
                      {project.challenges.map((challenge, index) => (
                        <li key={index}>{challenge}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* DELIVERABLES */}
                {project.deliverables && project.deliverables.length > 0 && (
                  <div className="project-deliverables mt-3">
                    <h3 className="project-header">Deliverables</h3>
                    <ul>
                      {project.deliverables.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* TECHNOLOGIES */}
                {project.tech && project.tech.length > 0 && (
                  <div className="project-tech mt-3">
                    <h3 className="project-header">Technologies Used</h3>
                    <div className="tech-list">
                      {project.tech.map((tech, index) => (
                        <span key={index}>
                          {techIcons[tech] || "🔧"} {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* ACTION */}
                {project.liveUrl && (
                  <div className="project-actions mt-3">
                    <Button href={project.liveUrl} icon={<HiArrowRight />}>
                      {detailCopy.liveDemoLabel}
                    </Button>
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-12">
              <div className="detail-notes">
                <div className="notes-box">
                  <FaRegStickyNote className="notes-icon" />
                  <p>
                    {project.notePrefix ?? detailCopy.notePrefix}{" "}
                    <strong>{project.noteCompany ?? detailCopy.noteCompany}</strong>
                    {project.noteSuffix ?? detailCopy.noteSuffix}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetailMain;
