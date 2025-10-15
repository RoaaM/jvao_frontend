import React, { useState } from "react"; 

export default function FAQs() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is the Jordanian Virtual Astronomical Observatory (JVAO)?",
      answer: "The JVAO is a comprehensive platform that provides access to astronomical data, tools, and services for researchers, educators, and astronomy enthusiasts in Jordan and the region. It serves as a bridge between Jordan and the global astronomical community."
    },
    {
      question: "Who can use JVAO services?",
      answer: "JVAO services are available to researchers, students, educators, and astronomy enthusiasts worldwide. We welcome users from universities, research institutions, and the general public interested in astronomical research and education."
    },
    {
      question: "What data is available through JVAO?",
      answer: "Currently, JVAO provides access to the JINAbase2021 dataset containing stellar abundance data for 67 chemical elements. We are working on integrating additional datasets including Gaia mission data and other astronomical databases."
    },
    {
      question: "How do I access the data?",
      answer: "You can access our data through our interactive web interface. Simply navigate to the Data section and select your desired dataset. The JINAbase Data Explorer provides tools for filtering, visualizing, and exporting data."
    },
    {
      question: "Is there a cost to use JVAO services?",
      answer: "Most of our basic services are free to use for educational and research purposes. Some advanced features and professional services may have associated costs. Please contact us for detailed information about pricing."
    },
    {
      question: "How can I contribute to JVAO?",
      answer: "We welcome contributions from the astronomical community! You can contribute by providing feedback, suggesting new features, sharing research results, or collaborating on joint projects. Contact us to discuss collaboration opportunities."
    },
    {
      question: "What technical requirements do I need?",
      answer: "JVAO is web-based and works with most modern browsers. For optimal performance, we recommend using Chrome, Firefox, Safari, or Edge with JavaScript enabled. No special software installation is required."
    },
    {
      question: "How often is the data updated?",
      answer: "Our datasets are regularly updated as new data becomes available from various sources. The JINAbase2021 dataset is currently the most recent version, and we continuously work on integrating newer datasets and research findings."
    },
    {
      question: "Can I download the data for offline analysis?",
      answer: "Yes! Our platform allows you to export filtered datasets in various formats including Excel, CSV, and JSON. You can also save generated plots as PNG images for use in presentations and publications."
    },
    {
      question: "How can I get help or support?",
      answer: "We provide comprehensive documentation and user guides. For technical support or questions, you can contact our support team through the contact information provided on our website. We also offer training workshops and tutorials."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Frequently Asked Questions</h1>
      <p className="page-subtitle">Find answers to common questions about JVAO services, data access, and usage.</p>
          
          <div className="faqs-container">
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-item ${openFAQ === index ? 'open' : ''}`}>
                <div className="faq-question" onClick={() => toggleFAQ(index)}>
                  <h3>{faq.question}</h3>
                  <span className="faq-icon">{openFAQ === index ? '−' : '+'}</span>
                </div>
                {openFAQ === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="contact-section">
            <h2>Still have questions?</h2>
            <p>If you can't find the answer you're looking for, please don't hesitate to contact us. Our team is here to help you make the most of JVAO's resources.</p>
            <div className="contact-info">
              <div className="contact-item">
                <h3>Email Support</h3>
                <p>support@jvao.jo</p>
              </div>
              <div className="contact-item">
                <h3>Research Collaboration</h3>
                <p>research@jvao.jo</p>
              </div>
              <div className="contact-item">
                <h3>General Inquiries</h3>
                <p>info@jvao.jo</p>
              </div>
            </div>
          </div>
    </div>
  );
}



