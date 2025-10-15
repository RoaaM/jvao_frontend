import React from "react"; 

export default function Scripts() {
  const scripts = [
    {
      title: "Stellar Abundance Plotter",
      description: "Python script for creating publication-quality plots of stellar abundance data with customizable error bars and annotations.",
      language: "Python",
      features: ["Matplotlib integration", "Error bar handling", "Custom styling", "Export options"],
      downloadLink: "#",
      status: "Available"
    },
    {
      title: "Data Filter & Analysis Tool",
      description: "Comprehensive tool for filtering and analyzing large astronomical datasets with statistical analysis capabilities.",
      language: "Python",
      features: ["Pandas integration", "Statistical tests", "Data filtering", "Export to CSV/Excel"],
      downloadLink: "#",
      status: "Available"
    },
    {
      title: "JINAbase Data Converter",
      description: "Utility script for converting between different astronomical data formats and standardizing abundance measurements.",
      language: "Python",
      features: ["Format conversion", "Data validation", "Batch processing", "Quality checks"],
      downloadLink: "#",
      status: "Available"
    },
    {
      title: "Interactive Plot Generator",
      description: "JavaScript-based tool for creating interactive astronomical plots with zoom, pan, and data point inspection capabilities.",
      language: "JavaScript",
      features: ["D3.js integration", "Interactive features", "Web-based", "Export options"],
      downloadLink: "#",
      status: "Coming Soon"
    },
    {
      title: "Statistical Analysis Suite",
      description: "R-based statistical analysis tools for advanced astronomical data analysis and hypothesis testing.",
      language: "R",
      features: ["Advanced statistics", "Hypothesis testing", "Regression analysis", "Visualization"],
      downloadLink: "#",
      status: "Coming Soon"
    },
    {
      title: "Data Quality Assessment",
      description: "Automated tool for assessing data quality, detecting outliers, and generating quality reports for astronomical datasets.",
      language: "Python",
      features: ["Outlier detection", "Quality metrics", "Automated reports", "Visualization"],
      downloadLink: "#",
      status: "Coming Soon"
    }
  ];

  const tutorials = [
    {
      title: "Getting Started with Python for Astronomy",
      description: "Basic tutorial covering Python libraries commonly used in astronomical data analysis.",
      duration: "2 hours",
      level: "Beginner"
    },
    {
      title: "Advanced Data Visualization Techniques",
      description: "Learn how to create publication-quality plots and visualizations for astronomical data.",
      duration: "3 hours",
      level: "Intermediate"
    },
    {
      title: "Statistical Analysis in Astronomy",
      description: "Comprehensive guide to statistical methods and their application in astronomical research.",
      duration: "4 hours",
      level: "Advanced"
    }
  ];

  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Analysis Scripts & Tools</h1>
      <p className="page-subtitle">Collection of Python, R, and JavaScript scripts designed for astronomical data analysis and visualization.</p>
          
          <div className="scripts-grid">
            {scripts.map((script, index) => (
              <div key={index} className="script-card">
                <div className="script-header">
                  <h3 className="script-title">{script.title}</h3>
                  <div className="script-meta">
                    <span className="script-language">{script.language}</span>
                    <span className={`script-status ${script.status.toLowerCase().replace(' ', '-')}`}>
                      {script.status}
                    </span>
                  </div>
                </div>
                
                <p className="script-description">{script.description}</p>
                
                <div className="script-features">
                  <h4>Features:</h4>
                  <ul>
                    {script.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                {script.status === "Available" ? (
                  <button className="script-button">
                    Download Script
                  </button>
                ) : (
                  <button className="script-button disabled" disabled>
                    Coming Soon
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="tutorials-section">
            <h2>Learning Resources</h2>
            <p>Enhance your skills with our comprehensive tutorials and guides for astronomical data analysis.</p>
            
            <div className="tutorials-grid">
              {tutorials.map((tutorial, index) => (
                <div key={index} className="tutorial-card">
                  <h3>{tutorial.title}</h3>
                  <p>{tutorial.description}</p>
                  <div className="tutorial-meta">
                    <span className="tutorial-duration">Duration: {tutorial.duration}</span>
                    <span className="tutorial-level">Level: {tutorial.level}</span>
                  </div>
                  <button className="tutorial-button">
                    Start Tutorial
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="contribute-section">
            <h2>Contribute Your Scripts</h2>
            <p>Have you developed useful scripts for astronomical data analysis? We'd love to feature them in our collection!</p>
            
            <div className="contribute-info">
              <div className="contribute-item">
                <h3>Submit Your Script</h3>
                <p>Share your Python, R, or JavaScript scripts with the astronomical community.</p>
              </div>
              <div className="contribute-item">
                <h3>Documentation Standards</h3>
                <p>We provide templates and guidelines for documenting your scripts properly.</p>
              </div>
              <div className="contribute-item">
                <h3>Community Recognition</h3>
                <p>Get recognition for your contributions and help advance astronomical research.</p>
              </div>
            </div>
            
            <button className="contribute-button">
              Submit a Script
            </button>
          </div>
    </div>
  );
}


