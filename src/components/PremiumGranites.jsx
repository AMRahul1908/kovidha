import React, { useState } from 'react';

const PremiumGranites = () => {
  const [selectedGranite, setSelectedGranite] = useState(null);

  const premiumGranites = [
    { name: 'Black Galaxy', subtitle: 'Elegant & Starry', image: '/images/black_galaxy.png', details: 'Black Galaxy granite is a mostly black granite with small gold or white flecks. Known for its elegant appearance, it is highly durable and excellent for countertops, flooring, and architectural features.' },
    { name: 'Imperial Red', subtitle: 'Bold & Luxurious', image: '/images/imperial_red.png', details: 'Imperial Red granite features a rich, deep red background with dark grains. It stands out with a luxurious finish, making it a favorite for bold kitchen countertops and monumental structures.' },
    { name: 'Colonial White', subtitle: 'Classic & Pristine', image: '/images/colonial_white.png', details: 'Colonial White granite blends soft creamy whites with pale grey highlights and tiny black garnets. It is a highly sought-after material for modern and classic bright kitchens.' },
    { name: 'Blue Pearl', subtitle: 'Metallic & Cool', image: '/images/blue_pearl.png', details: 'Blue Pearl granite is a stunning blue stone with iridescent metallic crystals. It originates from Norway and is renowned worldwide for its beautiful, cool reflection and extreme hardness.' },
    { name: 'Tan Brown', subtitle: 'Earthy & Rich', image: '/images/tan_brown.png', details: 'Tan Brown granite is characterized by dark brown, black, and grey flecks. Its earthy tones provide a warm, rich aesthetic that pairs exceptionally well with wooden cabinetry.' },
    { name: 'Absolute Black', subtitle: 'Pure & Modern', image: '/images/absolute_black.png', details: 'Absolute Black granite is a solid, deep black stone that offers a flawless, consistent color. It is the perfect choice for a sleek, ultra-modern design in both residential and commercial spaces.' },
    { name: 'Kashmir White', subtitle: 'Subtle & Elegant', image: '/images/kashmir_white.png', details: 'Kashmir White granite features subtle grey veins and tiny red garnets against a white background. It offers a delicate elegance and makes spaces feel open and bright.' },
    { name: 'Steel Grey', subtitle: 'Sophisticated & Versatile', image: '/images/steel_grey.png', details: 'Steel Grey granite is a mid-tone grey stone punctuated by lighter grey flecks. Its neutral, sophisticated color makes it highly versatile for almost any design palette.' }
  ];

  return (
    <>
      <section id="premium-granites" className="section-padding bg-dark">
        <div className="container text-center">
          <h2 className="section-title fade-in-up">Premium <span>Granites</span></h2>
          <p className="fade-in-up delay-1" style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem auto', fontSize: '1.1rem' }}>
            Explore our exclusive collection of the finest granites, known for their durability and timeless beauty.
          </p>
          <div className="projects-grid fade-in-up delay-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {premiumGranites.map((granite, idx) => (
              <div key={idx} className="project-card" style={{ cursor: 'pointer', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }} onClick={() => setSelectedGranite(granite)}>
                <div className="project-img" style={{ height: '200px' }}>
                  <img src={granite.image} alt={`${granite.name} Granite`} />
                  <div className="project-overlay" style={{ opacity: 0, transition: '0.3s' }} onMouseEnter={e => e.currentTarget.style.opacity=1} onMouseLeave={e => e.currentTarget.style.opacity=0}>
                    <span className="view-btn">View Details</span>
                  </div>
                </div>
                <div className="project-info" style={{ textAlign: 'center', padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.2rem' }}>{granite.name}</h3>
                  <p style={{ fontSize: '0.85rem' }}>{granite.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="fade-in-up delay-3" style={{ marginTop: '4rem', padding: '2rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>All types of Granites Available</h3>
            <p style={{ color: 'var(--text-main)', lineHeight: '1.8', fontSize: '1.05rem' }}>
              Black Galaxy • Imperial Red • Colonial White • Blue Pearl • Tan Brown • Absolute Black • Kashmir White • Steel Grey • Black Pearl • Emerald Pearl • Uba Tuba • Santa Cecilia • Giallo Ornamental • Baltic Brown • Verde Butterfly • River White • Viscon White • Hassan Green • Moon White • Prada Gold • Ruby Red • Sapphire Blue • Desert Brown • Paradiso • & Many More!
            </p>
          </div>
        </div>
      </section>

      {/* Granite Modal */}
      {selectedGranite && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(10, 10, 12, 0.9)', backdropFilter: 'blur(5px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '2rem' }} onClick={() => setSelectedGranite(null)}>
          <div style={{ backgroundColor: 'var(--bg-card)', padding: '2.5rem', borderRadius: '12px', maxWidth: '600px', width: '100%', position: 'relative', border: '1px solid rgba(212, 175, 55, 0.3)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', animation: 'fadeInUp 0.3s ease forwards' }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedGranite(null)} style={{ position: 'absolute', top: '15px', right: '20px', background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '2rem', cursor: 'pointer', transition: 'var(--transition)' }} onMouseEnter={e => e.target.style.color='var(--primary)'} onMouseLeave={e => e.target.style.color='var(--text-muted)'}>&times;</button>
            <h3 style={{ color: 'var(--primary)', fontSize: '2.2rem', marginBottom: '0.2rem', fontFamily: '"Playfair Display", serif' }}>{selectedGranite.name}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.1rem', letterSpacing: '1px' }}>{selectedGranite.subtitle}</p>
            <div style={{ height: '300px', width: '100%', marginBottom: '1.5rem', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
              <img src={selectedGranite.image} alt={selectedGranite.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <p style={{ color: 'var(--text-main)', lineHeight: '1.8', fontSize: '1.05rem' }}>{selectedGranite.details}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default PremiumGranites;
