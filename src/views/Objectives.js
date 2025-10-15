import React from "react"; 

export default function Objectives() {
  const objectives = [
    {
      title: "Data Accessibility",
      description: "Provide easy access to astronomical data from world-class telescopes and research facilities worldwide, making cutting-edge astronomical research accessible to researchers, students, and enthusiasts in Jordan and the region."
    },
    {
      title: "Research Collaboration",
      description: "Foster collaboration between Jordanian researchers and international astronomical communities, facilitating knowledge exchange and joint research projects in astrophysics and related fields."
    },
    {
      title: "Educational Enhancement",
      description: "Enhance astronomical education and research capabilities in Jordan by providing access to professional-grade tools, data analysis software, and educational resources for universities and research institutions."
    },
    {
      title: "Infrastructure Development",
      description: "Develop and maintain robust technological infrastructure to support astronomical research, including data storage, processing capabilities, and high-performance computing resources."
    },
    {
      title: "Community Building",
      description: "Build a vibrant astronomical community in Jordan by organizing workshops, seminars, and public outreach events to inspire the next generation of astronomers and space scientists."
    },
    {
      title: "Innovation & Technology",
      description: "Promote innovation in astronomical research by integrating advanced technologies such as machine learning, data visualization, and cloud computing into astronomical data analysis and research workflows."
    }
  ];

  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Our Objectives</h1>
      <p className="page-subtitle">The Jordanian Virtual Astronomical Observatory (JVAO) is committed to advancing astronomical research and education in Jordan and the broader region.</p>
          
          <div className="objectives-grid">
            {objectives.map((objective, index) => (
              <div key={index} className="objective-card">
                <div className="objective-number">{index + 1}</div>
                <h3 className="objective-title">{objective.title}</h3>
                <p className="objective-description">{objective.description}</p>
              </div>
            ))}
          </div>

          <div className="mission-section">
            <h2>Our Mission</h2>
            <p>To bridge the gap between Jordan and the global astronomical community by providing access to world-class astronomical data, tools, and research opportunities, while fostering education, collaboration, and innovation in the field of astronomy and astrophysics.</p>
          </div>

          <div className="vision-section">
            <h2>Our Vision</h2>
            <p>To establish Jordan as a regional hub for astronomical research and education, contributing to the global understanding of the universe while inspiring future generations of scientists and researchers.</p>
          </div>
    </div>
  );
}

