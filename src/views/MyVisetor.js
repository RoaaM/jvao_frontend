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
            style={{width:"100%", height:400}} 
            src="https://mapmyvisitors.com/map.png?d=rPw8wpvRGQtiwnoEEHgWID7jtYvcrZpQgcSyv2zEnuA&cl=ffffff"
            alt="Visitor tracking map showing global visitors to JVAO website"
          />
        </a>
      </div>
    </div>
  );
};

export default MyVisitors;
