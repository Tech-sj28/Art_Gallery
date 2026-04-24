import React, { useState } from 'react';
import '../assets/css/contact.css'; // your CSS

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error sending feedback:', error);
      setSubmitStatus('error');
    }

    setIsSubmitting(false);

    // Clear status message after 5 seconds
    setTimeout(() => setSubmitStatus(null), 5000);
  };

  const contactInfo = [
    { icon: "📍", title: "Visit Us", details: ["123 Art District", "Mumbai, Maharashtra 400001", "India"] },
    { icon: "📞", title: "Call Us", details: ["+91 98765 43210", "+91 98765 43211", "Mon-Fri: 10AM - 7PM"] },
    { icon: "✉️", title: "Email Us", details: ["support@artgallery.com", "artists@artgallery.com", "careers@artgallery.com"] },
    { icon: "🕒", title: "Gallery Hours", details: ["Monday - Friday: 10AM - 8PM", "Saturday - Sunday: 11AM - 6PM", "Closed on National Holidays"] }
  ];

  const faqs = [
    { question: "How do I purchase an artwork?", answer: "Simply browse our gallery, click on any artwork you like, and click the 'Add to Cart' button. You can then proceed to checkout to complete your purchase securely." },
    { question: "Do you offer international shipping?", answer: "Yes, we ship worldwide! Shipping costs and delivery times vary by location. You can calculate shipping at checkout." },
    { question: "What is your return policy?", answer: "We offer a 14-day satisfaction guarantee. If you're not happy with your purchase, you can return it for a full refund or exchange." },
    { question: "Can I commission a custom artwork?", answer: "Absolutely! Contact our team with your requirements, and we'll connect you with our talented artists for custom commissions." }
  ];

  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

  return (
    <>
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="container">
          <div className="contact-hero-content">
            <h1 className="animate__animated animate__fadeInUp">Get in Touch</h1>
            <p className="animate__animated animate__fadeInUp animate__delay-1s">
              We'd love to hear from you. Whether you have a question about our artwork, 
              want to collaborate, or just want to say hello.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="container my-5">
        <div className="row g-4">
          {contactInfo.map((info, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="contact-card animate__animated animate__fadeInUp" 
                   style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="contact-card-icon">{info.icon}</div>
                <h3>{info.title}</h3>
                {info.details.map((detail, i) => <p key={i}>{detail}</p>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form & Map */}
      <div className="container my-5">
        <div className="row g-5">
          {/* Contact Form */}
          <div className="col-lg-6">
            <div className="contact-form-wrapper animate__animated animate__fadeInLeft">
              <div className="section-header">
                <span className="section-badge">Send Message</span>
                <h2>We'd Love to<br />Hear From You</h2>
                <p>Fill out the form below and we'll get back to you within 24 hours.</p>
              </div>

              {submitStatus === 'success' && (
                <div className="alert-success">
                  ✓ Thank you for your message! We'll get back to you soon.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="alert-error">
                  ❌ Oops! Something went wrong. Please try again.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your Name" className="form-control" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Your Email" className="form-control" />
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Subject" className="form-control" />
                <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" placeholder="Your Message" className="form-control"></textarea>
                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          {/* Map */}
          <div className="col-lg-6">
            <div className="map-wrapper animate__animated animate__fadeInRight">
              <div className="section-header">
                <span className="section-badge">Find Us</span>
                <h2>Visit Our<br />Gallery</h2>
                <p>Come experience the art in person at our beautiful gallery space.</p>
              </div>
              <div className="map-container">
                <iframe
                  title="Gallery Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.9286768828697!2d72.83137831489416!3d19.07600168708871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c91d4f4b6b6b%3A0x6f6f6f6f6f6f6f6f!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1641234567890!5m2!1sen!2sin"
                  width="100%" height="300" style={{ border: 0 }} allowFullScreen="" loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">FAQ</span>
            <h2>Frequently Asked<br />Questions</h2>
            <p>Find answers to common questions about our gallery and services.</p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div key={index} className={`faq-item ${openFaq === index ? 'active' : ''}`} onClick={() => toggleFaq(index)}>
                    <div className="faq-question">
                      <h4>{faq.question}</h4>
                      <span className="faq-icon">{openFaq === index ? '−' : '+'}</span>
                    </div>
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="container my-5">
        <div className="newsletter-wrapper">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h3>Stay Updated with Our Newsletter</h3>
              <p>Subscribe to receive updates about new artworks, exhibitions, and special offers.</p>
            </div>
            <div className="col-lg-6">
              <form className="newsletter-form">
                <div className="input-group">
                  <input type="email" className="form-control" placeholder="Enter your email" />
                  <button className="btn btn-primary" type="button">Subscribe</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;