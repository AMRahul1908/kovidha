import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('Message Sent Successfully!');
        setFormData({ name: '', email: '', service: '', message: '' });
      } else {
        setStatus('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setStatus('Error connecting to the server.');
    }
  };

  return (
    <section id="contact" className="contact section-padding bg-dark">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info slide-in-left">
            <h2 className="section-title">Get in <span>Touch</span></h2>
            <p>Ready to start your next project? Contact us today for a consultation and let's build something extraordinary together.</p>
            <ul className="contact-list">
              <li>
                <span className="icon">📍</span>
                <span>#169/K,19th Main 1st Block,Rajajinagar,Bengaluru-560010</span>
              </li>
              <li>
                <span className="icon">📞</span>
                <span>+91 98809-99252</span>
              </li>
              <li>
                <span className="icon">✉️</span>
                <span>info@kovidha.in</span>
              </li>
            </ul>
          </div>
          <div className="contact-form slide-in-right">
            <form id="contactForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" id="name" required placeholder="Your Name" value={formData.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <input type="email" id="email" required placeholder="Your Email" value={formData.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <select id="service" required value={formData.service} onChange={handleChange}>
                  <option value="" disabled>Select Service</option>
                  <option value="construction">Construction</option>
                  <option value="granite">Granite Supply</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <textarea id="message" rows="5" required placeholder="Your Message" value={formData.message} onChange={handleChange}></textarea>
              </div>
              <button type="submit" className="btn-primary w-100">Send Message</button>
              {status && <p style={{ marginTop: '1rem', color: status.includes('Successfully') ? 'green' : 'orange' }}>{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
