import React from "react";
import jinabaseImage from '../images/query1.png';
import gaiaImage from '../images/query2.png';
import { Link } from "react-router-dom";

export default function Data() {
  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Data</h1>
      
      <div className="data-grid">
        {/* Jinabase Section */}
        <div className="data-card">
          <Link to="/jinabase" className="data-card-link">
            <h2 className="data-card-title">JINAbase</h2>
          </Link>
          
          <img
            className="data-card-image"
            src={jinabaseImage}
            alt="Jinabase"
          />
          
          <div className="data-card-description">
            <p>JINAbase is a specialized database concentrating on metal-poor stars, offering insights into the early universe's chemical makeup and stellar nucleosynthesis processes. Developed by the Joint Institute for Nuclear Astrophysics (JINA), it serves as a valuable resource for astronomers studying these unique celestial objects.</p>
          </div>
        </div>
        
        {/* Gaia Section */}
        <div className="data-card">
          <Link to="/gaia" className="data-card-link">
            <h2 className="data-card-title">Gaia</h2>
          </Link>
          
          <img
            className="data-card-image"
            src={gaiaImage}
            alt="Gaia"
          />
          
          <div className="data-card-description">
            <p>Gaia, launched by the European Space Agency in 2013, aims to map the Milky Way with unprecedented precision, charting the positions and movements of over a billion stars. Positioned at the second Lagrange point (L2), Gaia's advanced instruments provide detailed measurements of stellar positions and brightnesses.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
