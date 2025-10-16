import React, { useState } from 'react';
import './Portfolio.css';

const works = [
  { src: 'https://i.pinimg.com/736x/3d/c1/24/3dc12432f57caf6966ca55a9d6bb6a5e.jpg', title: 'Ruhun Səsi', year: 2023, medium: 'Oil on Canvas', type: 'Paintings' },
  { src: 'https://i.pinimg.com/736x/6f/c0/78/6fc078e237d0bbac4c75589c24459e54.jpg', title: 'Gizli Xəyallar', year: 2022, medium: 'Sketch', type: 'Sketches' },
  { src: 'https://i.pinimg.com/1200x/56/b1/d4/56b1d44abe90e454a8984c67267976e6.jpg', title: 'Daxili Səyahət', year: 2024, medium: 'Digital', type: 'Digital' },
  { src: 'https://i.pinimg.com/736x/29/35/12/293512529a5cac158c2ed93ebc5bd4a5.jpg', title: 'Portret: Qırmızı Sükut', year: 2023, medium: 'Commission', type: 'Commissions' },
  { src: 'https://i.pinimg.com/736x/69/bc/df/69bcdfcd6946f08572709d7cdeda6300.jpg', title: 'Abstrakt Rəng Harmoniyası', year: 2021, medium: 'Oil on Canvas', type: 'Paintings' },
  { src: 'https://i.pinimg.com/736x/56/5e/89/565e89919e660b19959bc16467decb0b.jpg', title: 'Səhərin İlk İşığı', year: 2022, medium: 'Acrylic', type: 'Paintings' },
  { src: 'https://i.pinimg.com/736x/49/84/42/49844230adce35141bebccc907c1b51b.jpg', title: 'Rənglər və Qaranlıq', year: 2023, medium: 'Mixed Media', type: 'Digital' },
  { src: 'https://i.pinimg.com/1200x/76/94/cb/7694cb05ca068e4b89e1f45a27a7c2f3.jpg', title: 'Xatirələr Üzərində', year: 2021, medium: 'Sketch', type: 'Sketches' },
  { src: 'https://i.pinimg.com/1200x/8d/6d/e4/8d6de49ffbb4a2896d54e65072b76ec3.jpg', title: 'Portret: Sükunət', year: 2024, medium: 'Commission', type: 'Commissions' },
  { src: 'https://i.pinimg.com/1200x/64/67/e1/6467e129773b2b7b2ef9b3411de371a0.jpg', title: 'Abstrakt Hisslər', year: 2023, medium: 'Oil on Canvas', type: 'Paintings' },
];

const Portfolio = () => {
  const [filter, setFilter] = useState('All');

  let filteredWorks = filter === 'All' ? works : works.filter(w => w.type === filter);

  if (filter !== 'All' && filteredWorks.length < 3) {
    const extra = filteredWorks.slice(0, 3 - filteredWorks.length);
    filteredWorks = [...filteredWorks, ...extra];
  }

  const displayedWorks = filter === 'All' ? filteredWorks : filteredWorks.slice(0, 3);

  const createWhatsAppLink = (title) => {
    const message = encodeURIComponent(`Salam! Mən sizin "${title}" əsərinizi sifariş etmək istəyirəm.`);
    return `https://wa.me/0513562838?text=${message}`;
  }

  return (
    <section className="portfolio-root">
      <div className="portfolio-hero">
        <h1>Portfolio — Rənglər və Duyğular</h1>
        <p>Hər fırça zərbəsi bir xatirə, hər rəng bir səsdir.</p>
        <div className="floating-blobs">
          <div className="blob blob1"></div>
          <div className="blob blob2"></div>
        </div>
      </div>

      <div className="portfolio-filters">
        {['All', 'Paintings', 'Sketches', 'Digital', 'Commissions'].map(f => (
          <button 
            key={f} 
            className={filter === f ? 'active' : ''}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {displayedWorks.map((work, i) => (
          <div className="portfolio-card" key={i}>
            <img src={work.src} alt={work.title} />
            <div className="overlay">
              <h3>{work.title}</h3>
              <p>{work.year} — {work.medium}</p>
            </div>
            <a 
              href={createWhatsAppLink(work.title)} 
              target="_blank" 
              rel="noopener noreferrer"
              className="order-button"
            >
              Sifariş et
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
