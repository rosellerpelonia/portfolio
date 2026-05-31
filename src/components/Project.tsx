import React, { useState } from "react";
import mock01 from "../assets/images/mock01.png";
import mock02 from "../assets/images/mock02.png";
import mock03 from "../assets/images/mock03.png";
import mock04 from "../assets/images/mock04.png";
import mock05 from "../assets/images/mock05.png";
import mock06 from "../assets/images/mock06.png";
import mock07 from "../assets/images/mock07.png";
import mock08 from "../assets/images/mock08.png";
import e_book from "../assets/images/e_book.png";
import pti_digimax from "../assets/images/pti_digimax.png";
import "../assets/styles/Project.scss";

const projects = [
  {
    image: pti_digimax,
    title: "PTI Accounting System",
    description:
      "Developed and customized accounting and CRM modules for client business operations, including dashboards, customer transactions, vendor processes, and financial reporting.",
  },
  {
    image: e_book,
    title: "High Speed Chase",
    description:
      "Designed, developed, and launched a 3D multiplayer racing game with C# and Unity.",
  },
  // {
  //   image: mock08,
  //   title: "Astro Raiders",
  //   description:
  //     "Developed and released a 2D shooting game with C# and Unity.",
  // },
  // {
  //   image: mock07,
  //   title: "Datum: Integrated Learning Platform",
  //   description:
  //     "Created an online educational platform that provides data science-focused learning resources using Ruby on Rails.",
  // },
 
  // {
  //   image: mock05,
  //   title: "COVID-19 Case Management",
  //   description:
  //     "Built charts for COVID and vaccination tracking using JavaScript and Google Sheets API v4.",
  // },
  // {
  //   image: mock04,
  //   title: "Multiple Regression Property Analysis",
  //   description:
  //     "Analyzed property prices using statistical methods such as OLS and multiple regression analysis.",
  // },
  // {
  //   image: mock03,
  //   title: "Programs of Study",
  //   description:
  //     "Designed and developed a custom CMS component using Java, Handlebars, and LESS.",
  // },
  // {
  //   image: mock02,
  //   title: "Transfer Evaluation Matrix",
  //   description:
  //     "Created an interactive CSV table generator to help students identify eligible transfer credits.",
  // },
  // {
  //   image: mock01,
  //   title: "Submeowrine",
  //   description:
  //     "Developed and released an Android mobile application using Java and Android Studio.",
  // },
];

function Project() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedTitle, setSelectedTitle] = useState<string>("");

  const openImage = (image: string, title: string) => {
    setSelectedImage(image);
    setSelectedTitle(title);
  };

  const closeImage = () => {
    setSelectedImage(null);
    setSelectedTitle("");
  };

  return (
    <div className="projects-container" id="projects">
      <h1>Personal / Client Projects</h1>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project" key={index}>
            <button
              type="button"
              className="project-image-button"
              onClick={() => openImage(project.image, project.title)}
              aria-label={`View ${project.title}`}
            >
              <img
                src={project.image}
                className="project-image zoom"
                alt={project.title}
              />
            </button>

            <h2>{project.title}</h2>
            <p>{project.description}</p>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="image-modal" onClick={closeImage}>
          <button
            type="button"
            className="image-modal-close"
            onClick={closeImage}
            aria-label="Close image preview"
          >
            ×
          </button>

          <div className="image-modal-content">
            <img src={selectedImage} alt={selectedTitle} />
            <p>{selectedTitle}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Project;