import React from "react"; 

export default function Services() {
  const services = [
    {
      title: "Data Analysis Services",
      description: "Professional astronomical data analysis using advanced statistical methods and machine learning techniques.",
      features: [
        "Stellar abundance analysis",
        "Statistical modeling",
        "Data visualization",
        "Custom analysis scripts"
      ],
      pricing: "Contact for pricing"
    },
    {
      title: "Research Consultation",
      description: "Expert consultation on astronomical research projects, methodology, and data interpretation.",
      features: [
        "Research design consultation",
        "Methodology guidance",
        "Data interpretation",
        "Publication support"
      ],
      pricing: "Contact for pricing"
    },
    {
      title: "Training & Workshops",
      description: "Educational workshops and training sessions on astronomical data analysis and research methods.",
      features: [
        "Python programming for astronomy",
        "Data visualization techniques",
        "Statistical analysis methods",
        "Research methodology"
      ],
      pricing: "Group rates available"
    },
    {
      title: "Custom Software Development",
      description: "Development of custom software tools and applications for astronomical research and education.",
      features: [
        "Web applications",
        "Data processing tools",
        "Visualization software",
        "API development"
      ],
      pricing: "Project-based pricing"
    },
    {
      title: "Collaborative Research",
      description: "Joint research projects and collaborations with international astronomical institutions.",
      features: [
        "Joint publications",
        "Data sharing agreements",
        "Research partnerships",
        "Student exchanges"
      ],
      pricing: "Negotiable terms"
    },
    {
      title: "Technical Support",
      description: "Comprehensive technical support for users of JVAO platforms and services.",
      features: [
        "Platform troubleshooting",
        "Data access assistance",
        "Usage guidance",
        "Feature requests"
      ],
      pricing: "Free for basic support"
    }
  ];

  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Our Services</h1>
      <p className="page-subtitle">Professional astronomical research services designed to support your research goals and enhance your scientific capabilities.</p>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-header">
                  <h3 className="service-title">{service.title}</h3>
                  <span className="service-pricing">{service.pricing}</span>
                </div>
                
                <p className="service-description">{service.description}</p>
                
                <div className="service-features">
                  <h4>Service Includes:</h4>
                  <ul>
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <button className="service-button">
                  Contact Us
                </button>
              </div>
            ))}
          </div>

          <div className="services-info">
            <h2>Why Choose Our Services?</h2>
            
            <div className="info-grid">
              <div className="info-item">
                <h3>Expert Team</h3>
                <p>Our team consists of experienced astronomers, data scientists, and software developers with expertise in astronomical research and data analysis.</p>
              </div>
              <div className="info-item">
                <h3>Cutting-Edge Technology</h3>
                <p>We use the latest tools and technologies in astronomical data analysis, including machine learning, advanced visualization, and cloud computing.</p>
              </div>
              <div className="info-item">
                <h3>Collaborative Approach</h3>
                <p>We work closely with our clients to understand their research goals and provide tailored solutions that meet their specific needs.</p>
              </div>
            </div>
          </div>

          <div className="contact-section">
            <h2>Get Started Today</h2>
            <p>Ready to enhance your astronomical research capabilities? Contact us to discuss your project requirements and how we can help you achieve your research goals.</p>
            
            <div className="contact-methods">
              <div className="contact-method">
                <h3>Email Us</h3>
                <p>services@jvao.jo</p>
              </div>
              <div className="contact-method">
                <h3>Schedule a Consultation</h3>
                <p>Book a free 30-minute consultation to discuss your project needs.</p>
              </div>
              <div className="contact-method">
                <h3>Call Us</h3>
                <p>+962 (0) 5 XXX XXXX</p>
              </div>
            </div>
          </div>
    </div>
  );
}
