import React from 'react';

const MyVisitors = () => {
  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Our Visitors Map</h1>
      
      <div className="map-container">
        <a 
          href="https://mapmyvisitors.com/web/1bw4x"  
          title="Visit tracker"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img 
            style={{
              width: "100%", 
              height: "auto",
              maxHeight: "400px",
              objectFit: "contain",
              imageRendering: "high-quality",
              imageRendering: "-webkit-optimize-contrast"
            }} 
            src="https://mapmyvisitors.com/map.png?d=rPw8wpvRGQtiwnoEEHgWID7jtYvcrZpQgcSyv2zEnuA&cl=ffffff&w=1200&h=600"
            alt="Visitor tracking map showing global visitors to JVAO website"
          />
        </a>
      </div>
    </div>
  );
};

export default MyVisitors;
