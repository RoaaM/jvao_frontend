import React from "react";
import { Link } from "react-router-dom"; 

export default function Products() {
  const products = [
    {
      title: "JINAbase Data Explorer",
      description: "Interactive platform for exploring stellar abundance data from the JINAbase2021 dataset. Features include advanced filtering, plotting capabilities, and data export functionality.",
      features: ["67 chemical elements", "Interactive plots", "Data filtering", "Export capabilities"],
      link: "/jinabase",
      status: "Available"
    },
    {
      title: "Gaia Data Interface",
      description: "Access to Gaia mission data for stellar positions, proper motions, and photometric measurements. Currently in development.",
      features: ["Stellar positions", "Proper motions", "Photometry", "Parallax measurements"],
      link: "/gaia",
      status: "Coming Soon"
    },
    {
      title: "Data Analysis Scripts",
      description: "Collection of Python scripts and tools for astronomical data analysis, including custom plotting functions and statistical analysis tools.",
      features: ["Python scripts", "Statistical tools", "Plotting functions", "Data processing"],
      link: "/scripts",
      status: "Coming Soon"
    },
    {
      title: "Research Services",
      description: "Professional astronomical research services including data analysis, consultation, and collaborative research opportunities.",
      features: ["Data analysis", "Research consultation", "Collaboration", "Training"],
      link: "/services",
      status: "Available"
    }
  ];

  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Our Products</h1>
      <p className="page-subtitle">Explore our suite of astronomical tools, databases, and services designed to support research and education in astronomy and astrophysics.</p>
          
          <div className="products-grid">
            {products.map((product, index) => (
              <div key={index} className="product-card">
                <div className="product-header">
                  <h3 className="product-title">{product.title}</h3>
                  <span className={`product-status ${product.status.toLowerCase().replace(' ', '-')}`}>
                    {product.status}
                  </span>
                </div>
                
                <p className="product-description">{product.description}</p>
                
                <div className="product-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {product.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                {product.status === "Available" ? (
                  <Link to={product.link} className="product-button">
                    Explore Now
                  </Link>
                ) : (
                  <button className="product-button disabled" disabled>
                    Coming Soon
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="products-info">
            <h2>About Our Products</h2>
            <p>Our products are designed with researchers, educators, and astronomy enthusiasts in mind. Each tool is carefully developed to provide accurate, reliable, and user-friendly access to astronomical data and analysis capabilities.</p>
            
            <div className="info-grid">
              <div className="info-item">
                <h3>Research-Grade Data</h3>
                <p>All our datasets come from peer-reviewed sources and are maintained to the highest scientific standards.</p>
              </div>
              <div className="info-item">
                <h3>User-Friendly Interface</h3>
                <p>Intuitive design makes complex astronomical data accessible to users of all experience levels.</p>
              </div>
              <div className="info-item">
                <h3>Regular Updates</h3>
                <p>Our databases and tools are regularly updated with the latest astronomical data and research findings.</p>
              </div>
            </div>
          </div>
    </div>
  );
}

