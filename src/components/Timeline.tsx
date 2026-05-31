import React from "react";
import "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "../assets/styles/Timeline.scss";

const careerItems = [
  {
    date: "Nov 2025 - Present",
    title: "Full Stack Java Developer",
    company: "NCS Philippines",
    location: "BGC, Philippines / Work From Home",
    badge: "GCash / Globe FinTech Innovations",
    description:
      "Assigned to GCash fintech backend initiatives, supporting Java/Spring Boot APIs, CI/CD validation, deployment readiness, and cloud-native workflows.",
    highlights: ["FinTech Backend", "Java / Spring Boot", "REST APIs", "CI/CD"],
  },
  {
    date: "Jun 2025 - Oct 2025",
    title: "Software Engineer",
    company: "DIGIMAX",
    location: "Philippines",
    badge: "ERP, CRM & Accounting Systems",
    description:
      "Developed and customized web-based accounting, ERP, and CRM modules based on client business requirements.",
    highlights: ["Vue.js", "Laravel", "MySQL", "PDF Reports"],
  },
  {
    date: "Mar 2025 - May 2025",
    title: "Support Analyst",
    company: "RCBC",
    location: "BGC, Philippines",
    badge: "Banking Support & Delivery",
    description:
      "Handled issue tickets, change requests, deployment coordination, production support, and Java automation tasks.",
    highlights: ["Production Support", "Ticket Handling", "Java Automation", "GitLab"],
  },
  {
    date: "Mar 2022 - Mar 2025",
    title: "Software Developer",
    company: "Gardenia Bakeries Philippines Inc.",
    location: "Laguna, Philippines",
    badge: "Android, Web & Business Systems",
    description:
      "Built Android applications, web modules, backend APIs, approval workflows, and logistics-related business systems.",
    highlights: ["Android Apps", "Laravel", "APIs", "Workflow Automation"],
  },
];

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career History</h1>

        <VerticalTimeline>
          {careerItems.map((item, index) => (
            <VerticalTimelineElement
              key={index}
              className="vertical-timeline-element--work"
              contentStyle={{ background: "white", color: "rgb(39, 40, 34)" }}
              contentArrowStyle={{ borderRight: "7px solid white" }}
              date={item.date}
              iconStyle={{ background: "#5000ca", color: "#fff" }}
              icon={<FontAwesomeIcon icon={faBriefcase} />}
            >
              <div className="career-card">
                <span className="career-badge">{item.badge}</span>

                <span className="career-period">{item.date}</span>

                <h3 className="vertical-timeline-element-title">
                  {item.title}
                </h3>

                <h4 className="vertical-timeline-element-subtitle">
                  {item.company}
                </h4>

                <p className="career-location">{item.location}</p>

                <p className="career-description">{item.description}</p>

                <div className="career-highlights">
                  {item.highlights.map((highlight, highlightIndex) => (
                    <span key={highlightIndex} className="career-chip">
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;