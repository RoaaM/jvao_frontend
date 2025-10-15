import React from "react";

export default function AboutUs() {
  const teamMembers = [
    {
      name: "Dr. Mohammad Mardini",
      title: "CEO & Founder",
      email: "Mmardini@Zu.Edu.Jo",
      description: "Leading the JVAO initiative with extensive experience in astronomical research and data analysis. Dr. Mardini is passionate about making astronomical data accessible to researchers worldwide.",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Dr. Sarah Al-Zahra",
      title: "Research Director",
      email: "sarah.alzahra@jvao.jo",
      description: "Expert in stellar astrophysics and galactic structure studies. Dr. Al-Zahra oversees research collaborations and ensures the scientific integrity of our datasets.",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Dr. Ahmed Hassan",
      title: "Technical Lead",
      email: "ahmed.hassan@jvao.jo",
      description: "Specialized in astronomical software development and data visualization. Dr. Hassan leads our technical team in creating innovative tools for data analysis.",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Dr. Fatima Al-Rashid",
      title: "Education Coordinator",
      email: "fatima.alrashid@jvao.jo",
      description: "Focused on educational outreach and training programs. Dr. Al-Rashid develops workshops and tutorials to help researchers maximize their use of JVAO resources.",
      image: "/api/placeholder/300/300"
    }
  ];

  return (
    <div className="page-container fade-in">
      <h1 className="page-title">About Us</h1>
      <p className="page-subtitle">Meet the team behind the Jordanian Virtual Astronomical Observatory</p>

          <div className="about-section">
            <h2>Our Story</h2>
            <p>
              The Jordanian Virtual Astronomical Observatory (JVAO) was born from a vision to democratize access to astronomical data and research tools. Our team comprises passionate astronomers, data scientists, and educators who believe that cutting-edge astronomical research should be accessible to researchers worldwide, regardless of their institutional resources.
            </p>
            <p>
              Based at Zarqa University in Jordan, we have created a comprehensive platform that bridges the gap between local researchers and the global astronomical community. Our mission is to provide world-class astronomical data, tools, and services while fostering education, collaboration, and innovation in the field of astronomy and astrophysics.
            </p>
          </div>

          <div className="mission-vision">
            <div className="mission-card">
              <h3>Our Mission</h3>
              <p>To provide accessible, high-quality astronomical data and tools that enable researchers, educators, and students to conduct cutting-edge astronomical research and contribute to our understanding of the universe.</p>
            </div>
            <div className="vision-card">
              <h3>Our Vision</h3>
              <p>To establish Jordan as a regional hub for astronomical research and education, contributing to the global understanding of the universe while inspiring future generations of scientists and researchers.</p>
            </div>
          </div>

          <div className="values-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <h4>Accessibility</h4>
                <p>Making astronomical data and tools accessible to researchers worldwide, regardless of their institutional resources.</p>
              </div>
              <div className="value-item">
                <h4>Excellence</h4>
                <p>Maintaining the highest standards of scientific rigor and data quality in all our products and services.</p>
              </div>
              <div className="value-item">
                <h4>Collaboration</h4>
                <p>Fostering partnerships and collaborations within the global astronomical community.</p>
              </div>
              <div className="value-item">
                <h4>Innovation</h4>
                <p>Continuously developing new tools and methods to advance astronomical research and education.</p>
              </div>
            </div>
          </div>

          <div className="team-section">
            <h2>Our Team</h2>
            <p>Meet the dedicated professionals who make JVAO possible:</p>
            
            <div className="team-grid">
              {teamMembers.map((member, index) => (
                <div key={index} className="team-card">
                  <div className="team-image">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="team-info">
                    <h3>{member.name}</h3>
                    <p className="team-title">{member.title}</p>
                    <p className="team-description">{member.description}</p>
                    <p className="team-email">{member.email}</p>
                    <button className="contact-button">Contact</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="partnerships-section">
            <h2>Partnerships & Collaborations</h2>
            <p>We are proud to collaborate with leading institutions and organizations in the astronomical community:</p>
            
            <div className="partnerships-grid">
              <div className="partnership-item">
                <h4>Zarqa University</h4>
                <p>Our home institution providing infrastructure and academic support.</p>
              </div>
              <div className="partnership-item">
                <h4>European Space Agency</h4>
                <p>Collaborating on Gaia mission data integration and analysis.</p>
              </div>
              <div className="partnership-item">
                <h4>Joint Institute for Nuclear Astrophysics</h4>
                <p>Partnership in JINAbase data integration and stellar abundance research.</p>
              </div>
              <div className="partnership-item">
                <h4>International Astronomical Union</h4>
                <p>Active participation in global astronomical initiatives and standards.</p>
              </div>
            </div>
          </div>

          <div className="contact-section">
            <h2>Get in Touch</h2>
            <p>We'd love to hear from you! Whether you're a researcher, educator, or astronomy enthusiast, we're here to help.</p>
            
            <div className="contact-info">
              <div className="contact-item">
                <h4>General Inquiries</h4>
                <p>info@jvao.jo</p>
              </div>
              <div className="contact-item">
                <h4>Research Collaboration</h4>
                <p>research@jvao.jo</p>
              </div>
              <div className="contact-item">
                <h4>Technical Support</h4>
                <p>support@jvao.jo</p>
              </div>
              <div className="contact-item">
                <h4>Education & Training</h4>
                <p>education@jvao.jo</p>
              </div>
            </div>
          </div>
    </div>
  );
}
