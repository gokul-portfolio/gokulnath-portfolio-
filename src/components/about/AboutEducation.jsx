"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaGraduationCap,
  FaUniversity,
  FaSchool,
  FaAward,
} from "react-icons/fa";
import aboutContent from "../../content/about.json";
import useClickSound from "../../hooks/useClickSound";
import { sortByOrder } from "../../utils/contentHelpers";

const DEFAULT_EDUCATION_DATA =
  aboutContent.sections.find((section) => section.type === "aboutEducation")?.data || {};

const EDU_ICONS = {
  FaGraduationCap: <FaGraduationCap />,
  FaUniversity: <FaUniversity />,
  FaSchool: <FaSchool />,
  FaAward: <FaAward />,
};

const PREVIEW_ACTIVITY_COUNT = 4;

const AboutEducation = ({ data = DEFAULT_EDUCATION_DATA }) => {
  const sectionRef = useRef(null);
  const playClickSound = useClickSound();
  const [expandedMap, setExpandedMap] = useState({});

  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const items = useMemo(() => sortByOrder(data.items), [data.items]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    const fallbackTimer = window.setTimeout(() => {
      setInView(true);
    }, 800);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const handleCardMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const toggleActivities = (key) => {
    playClickSound();
    setExpandedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (items.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className={`about-edu-sec ${inView ? "about-edu-sec--visible" : ""}`}
    >
      <Container fluid>
        <div className="about-edu-header text-center">
          <h4 className="bg-header">{data.bgHeader}</h4>
          {data.subTitle && <p className="about-edu-sub">{data.subTitle}</p>}
          <h2 className="main-head">{data.heading}</h2>
        </div>

        <div className="about-edu-grid">
          <Row className="g-4 align-items-stretch">
            {items.map((item, idx) => {
              const cardKey = `${item.institution}-${item.order}`;
              const activities = item.activities || [];
              const isExpanded = Boolean(expandedMap[cardKey]);
              const hasMore = activities.length > PREVIEW_ACTIVITY_COUNT;
              const visibleActivities = isExpanded
                ? activities
                : activities.slice(0, PREVIEW_ACTIVITY_COUNT);

              return (
                <Col lg={6} md={6} sm={12} key={cardKey}>
                  <article
                    className="about-edu-card h-100"
                    style={{ "--edu-idx": idx }}
                    onMouseMove={handleCardMove}
                  >
                    <span className="about-edu-spotlight" aria-hidden="true" />
                    <div className="about-edu-top-bar" aria-hidden="true" />

                    <div className="about-edu-card-head">
                      <div className="about-edu-icon" aria-hidden="true">
                        {EDU_ICONS[item.icon] || <FaGraduationCap />}
                      </div>

                      <div className="about-edu-meta">
                        <span className="about-edu-period">{item.period}</span>
                        {item.grade && (
                          <span className="about-edu-grade">{item.grade}</span>
                        )}
                      </div>
                    </div>

                    <h3>{item.institution}</h3>
                    <h4>{item.degree}</h4>
                    <p className="about-edu-summary">{item.summary}</p>

                    {activities.length > 0 && (
                      <div className="about-edu-activities">
                        <span className="about-edu-label">
                          Activities &amp; Societies
                        </span>
                        <div className="about-edu-chips">
                          {visibleActivities.map((act) => (
                            <span className="about-edu-chip" key={act}>
                              {act}
                            </span>
                          ))}
                          {hasMore && (
                            <button
                              type="button"
                              className="about-edu-more-btn"
                              onClick={() => toggleActivities(cardKey)}
                              aria-expanded={isExpanded}
                            >
                              {isExpanded
                                ? "Show less"
                                : `+${activities.length - PREVIEW_ACTIVITY_COUNT} more`}
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {item.skills?.length > 0 && (
                      <div className="about-edu-skills">
                        {item.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    )}
                  </article>
                </Col>
              );
            })}
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default AboutEducation;
