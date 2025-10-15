import React from "react"; 

export default function Gaia() {
  const gaiaFeatures = [
    {
      title: "Stellar Positions",
      description: "Precise positions for over 1 billion stars with unprecedented accuracy.",
      accuracy: "Micro-arcsecond precision"
    },
    {
      title: "Proper Motions",
      description: "Measurements of stellar motions across the sky, revealing galactic dynamics.",
      accuracy: "Sub-milliarcsecond/year precision"
    },
    {
      title: "Parallax Measurements",
      description: "Distance measurements to stars using the parallax method.",
      accuracy: "Sub-milliarcsecond precision"
    },
    {
      title: "Photometry",
      description: "Multi-band photometric measurements in Gaia's G, BP, and RP filters.",
      accuracy: "Millimagnitude precision"
    },
    {
      title: "Radial Velocities",
      description: "Spectroscopic measurements of stellar radial velocities.",
      accuracy: "Sub-km/s precision"
    },
    {
      title: "Astrometry",
      description: "Fundamental astrometric parameters including positions, proper motions, and parallaxes.",
      accuracy: "Highest precision available"
    }
  ];

  const applications = [
    {
      title: "Galactic Structure Studies",
      description: "Understanding the formation and evolution of our Milky Way galaxy through detailed stellar mapping."
    },
    {
      title: "Stellar Evolution Research",
      description: "Studying stellar properties and evolution using precise distance and luminosity measurements."
    },
    {
      title: "Dark Matter Investigations",
      description: "Probing the distribution of dark matter through stellar kinematics and dynamics."
    },
    {
      title: "Exoplanet Detection",
      description: "Identifying and characterizing exoplanetary systems through astrometric and photometric variations."
    }
  ];

  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Gaia Mission Data</h1>
      <p className="page-subtitle">Access to the European Space Agency's Gaia mission data for the most comprehensive map of our Milky Way galaxy.</p>

          <div className="gaia-intro">
            <h2>About the Gaia Mission</h2>
            <p>
              Gaia is a space observatory of the European Space Agency (ESA) launched in 2013. Its primary mission is to create the most accurate three-dimensional map of our Milky Way galaxy by measuring the positions, distances, and motions of over one billion stars. Gaia's data revolutionizes our understanding of stellar astronomy and galactic structure.
            </p>
            
            <div className="mission-stats">
              <div className="stat-item">
                <h3>1.8 Billion</h3>
                <p>Stars Catalogued</p>
              </div>
              <div className="stat-item">
                <h3>3 Releases</h3>
                <p>Data Releases Published</p>
              </div>
              <div className="stat-item">
                <h3>Micro-arcsecond</h3>
                <p>Position Accuracy</p>
              </div>
              <div className="stat-item">
                <h3>10+ Years</h3>
                <p>Mission Duration</p>
              </div>
            </div>
          </div>
          
          <div className="features-section">
            <h2>Data Types Available</h2>
            <div className="features-grid">
              {gaiaFeatures.map((feature, index) => (
                <div key={index} className="feature-card">
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  <span className="feature-accuracy">{feature.accuracy}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="applications-section">
            <h2>Research Applications</h2>
            <div className="applications-grid">
              {applications.map((app, index) => (
                <div key={index} className="application-card">
                  <h3>{app.title}</h3>
                  <p>{app.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="status-section">
            <h2>Current Status</h2>
            <div className="status-info">
              <div className="status-item">
                <h3>Development Phase</h3>
                <p>Our Gaia data interface is currently in development. We are working on integrating Gaia DR3 (Data Release 3) data with our platform to provide seamless access to stellar positions, proper motions, parallaxes, and photometric measurements.</p>
              </div>
              
              <div className="status-item">
                <h3>Expected Features</h3>
                <ul>
                  <li>Interactive stellar position mapping</li>
                  <li>Proper motion visualization</li>
                  <li>Distance calculation tools</li>
                  <li>Photometric analysis capabilities</li>
                  <li>Cross-matching with other catalogs</li>
                  <li>Export functionality for research use</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="coming-soon-section">
            <div className="coming-soon-content">
              <h2>Coming Soon</h2>
              <p>We're working hard to bring you comprehensive access to Gaia mission data. The interface will provide powerful tools for exploring stellar positions, motions, and properties with unprecedented precision.</p>
              
              <div className="timeline">
                <div className="timeline-item">
                  <h4>Q2 2024</h4>
                  <p>Basic Gaia data integration</p>
                </div>
                <div className="timeline-item">
                  <h4>Q3 2024</h4>
                  <p>Interactive visualization tools</p>
                </div>
                <div className="timeline-item">
                  <h4>Q4 2024</h4>
                  <p>Advanced analysis features</p>
                </div>
              </div>
              
              <button className="notify-button">
                Notify Me When Available
              </button>
            </div>
          </div>
    </div>
  );
}


