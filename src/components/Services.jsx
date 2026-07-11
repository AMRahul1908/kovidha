import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const navigate = useNavigate();

  const servicesList = [
    {
      id: 1,
      icon: '🏗️',
      title: 'Commercial Construction',
      shortDesc: 'Building state-of-the-art commercial plazas, offices, and retail spaces designed for the future.',
      longDesc: 'Our commercial construction division specializes in creating robust, scalable, and aesthetically pleasing environments for businesses. We handle everything from initial architectural planning and structural engineering to the final interior finishes. With a focus on modern design trends, energy efficiency, and regulatory compliance, we ensure your commercial space is built to support your business goals.',
      features: ['Office Complexes & Plazas', 'Retail & Shopping Centers', 'Structural Engineering', 'Energy Efficient Designs']
    },
    {
      id: 2,
      icon: '🏡',
      title: 'Residential Projects',
      shortDesc: 'Crafting luxurious villas and apartments that define comfort and elegant living.',
      longDesc: 'We understand that a home is more than just a building—it is a sanctuary. Our residential projects range from custom-built luxury villas to multi-family apartment complexes. We emphasize quality materials, functional layouts, and exquisite detailing to create living spaces that offer maximum comfort, security, and long-term value for you and your family.',
      features: ['Custom Luxury Villas', 'Multi-story Apartments', 'Interior & Exterior Finishing', 'Landscape Integration']
    },
    {
      id: 3,
      icon: '✨',
      title: 'Premium Granites',
      shortDesc: 'Supplying and installing the finest quality granites for flooring, countertops, and cladding.',
      longDesc: 'As both developers and granite suppliers, we offer unparalleled access to top-tier stone materials. We source, process, and install premium granites for various applications including elegant flooring, durable kitchen countertops, and striking exterior cladding. Our expert craftsmen ensure flawless installation that highlights the natural beauty of the stone.',
      features: ['Wide Variety of Colors', 'Custom Cutting & Polishing', 'Professional Installation', 'Export Quality Material']
    },
    {
      id: 4,
      icon: '📐',
      title: 'Architectural Design',
      shortDesc: 'In-house design team providing innovative and sustainable architectural solutions.',
      longDesc: 'Great construction begins with visionary design. Our in-house team of experienced architects and designers work closely with clients to conceptualize spaces that are both beautiful and highly functional. Using the latest 3D modeling and rendering software, we help you visualize your project before ground is even broken, ensuring every detail aligns with your vision.',
      features: ['Concept & Master Planning', '3D Modeling & Rendering', 'Interior Design', 'Sustainable Architecture']
    }
  ];

  return (
    <>
      <section id="services" className="services section-padding bg-dark">
        <div className="container">
          <div className="section-header text-center fade-in-up">
            <h2 className="section-title">Our <span>Services</span></h2>
            <p>Comprehensive solutions from foundation to finish.</p>
          </div>
          <div className="services-grid">
            {servicesList.map((service, index) => (
              <div 
                key={service.id} 
                className={`service-card fade-in-up delay-${(index % 4) + 1}`}
                onClick={() => {
                  if (service.id === 2) {
                    navigate('/projects');
                    window.scrollTo(0, 0);
                  } else if (service.id === 3) {
                    navigate('/');
                    let attempts = 0;
                    const checkExist = setInterval(() => {
                      const el = document.getElementById('premium-granites');
                      if (el) {
                        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        clearInterval(checkExist);
                      } else if (attempts > 15) {
                        clearInterval(checkExist);
                      }
                      attempts++;
                    }, 100);
                  } else {
                    setSelectedService(service);
                  }
                }}
                style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
              >
                <div className="icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.shortDesc}</p>
                <div style={{ marginTop: '1.5rem', color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                  {service.id === 2 ? 'View Projects' : service.id === 3 ? 'View Collection' : 'Read More'} <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(10, 10, 12, 0.95)', backdropFilter: 'blur(5px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '2rem' }} onClick={() => setSelectedService(null)}>
          <div style={{ backgroundColor: 'var(--bg-card)', padding: '3rem', borderRadius: '12px', maxWidth: '700px', width: '100%', position: 'relative', border: '1px solid rgba(212, 175, 55, 0.3)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', animation: 'fadeInUp 0.3s ease forwards' }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedService(null)} style={{ position: 'absolute', top: '20px', right: '25px', background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '2.5rem', cursor: 'pointer', transition: 'var(--transition)' }} onMouseEnter={e => e.target.style.color='var(--primary)'} onMouseLeave={e => e.target.style.color='var(--text-muted)'}>&times;</button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ fontSize: '4rem', background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100px', height: '100px', border: '1px solid var(--primary)' }}>
                {selectedService.icon}
              </div>
              <div>
                <h3 style={{ color: 'var(--white)', fontSize: '2.2rem', marginBottom: '0.5rem', fontFamily: '"Playfair Display", serif' }}>{selectedService.title}</h3>
                <p style={{ color: 'var(--primary)', fontSize: '1.1rem', letterSpacing: '1px' }}>{selectedService.shortDesc}</p>
              </div>
            </div>

            <p style={{ color: 'var(--text-main)', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '2rem' }}>
              {selectedService.longDesc}
            </p>

            <div>
              <h4 style={{ color: 'var(--white)', fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Key Offerings:</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {selectedService.features.map((feature, idx) => (
                  <li key={idx} style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ color: 'var(--primary)' }}>✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Services;
