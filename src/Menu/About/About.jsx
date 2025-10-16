import React from 'react';
import './About.css';

const exhibitions = [
  { year: 2024, title: 'Rənglərin Səssizliyi — Şəxsi Sərgi', place: 'Bakı, Azərbaycan' },
  { year: 2023, title: 'Çağdaş Əsərlər Qrupu', place: 'İstanbul, Türkiyə' },
  { year: 2022, title: 'Onlayn Koleksiya — “Daxili Atmosfer”', place: 'Online' }
];

const commissions = [
  'Portret və ailə tabloları (xüsusi sifarişlə)',
  'Məkan dekorativ əsərləri (kafe / studiya üçün)',
  'Korporativ kolleksiyalar üçün xüsusi əsərlər'
];

const About = () => {
  return (
    <section className="about-root">
      <div className="about-hero">
       <video
  src="/video/videoplayback.mp4"
  loop
  muted
  controls
  style={{ width: '100%', height: '300px', borderRadius: '12px' }}
></video>


        <div className="hero-content">
          <h1 className="title">Mənim Hekayəm — Rənglərlə Yazılan...</h1>
          <p className="lede">
            Mənim üçün rəssamlıq bir nəfəs, bir xatirə və ən çox da insan ruhuna verilmiş bir hədiyyədir. Hər fırça zərbəsində
            mən keçmişi, indini və gələcəyi birləşdirən bir sətir yazıram.
          </p>
          <blockquote className="poem">“Hər rəsm bir sirr, hər sirr bir ürəyin pəncərəsidir.”</blockquote>
        </div>
      </div>

      <div className="about-grid">
        <div className="bio card">
          <h2>Haqqımda</h2>
          <p>
            Uşaqlıqdan rənglərin cazibəsinə düşdüm — kağız üzərində qaçan xəttlər, səhər günəşinin divardakı kölgəsi və insan
            portretlərinin sükutu məni daim çəkdi. Mən əsərlərdə yalnız görüntü yaratmıram; hissləri xatırlamaq üçün məkanlar
            inşa edirəm. Abstrakt çalarlar və portret elementləri mənim işimin əsas müstəvisidir: duyğu ilə görünüşü birləşdirirəm.
          </p>
        </div>

        <div className="style card">
          <h2>Sənət Üslubum & Texnika</h2>
          <ul>
            <li><strong>Üslub:</strong> Abstrakt + Portret</li>
            <li><strong>Material:</strong> Akril, yağlı boya, qarışıq media</li>
            <li><strong>Məqsəd:</strong> Hər əsər ilə baxanda fərqli duyğu oyatmaq</li>
          </ul>
        </div>

        <div className="exhibitions card">
          <h2>Sərgilər & Təqdimatlar</h2>
          <ul>
            {exhibitions.map((e, i) => (
              <li key={i}>
                <span className="year">{e.year}</span>
                <span className="event">{e.title}</span>
                <span className="place"> — {e.place}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="commissions card">
          <h2>Sifarişlər</h2>
          <ul>
            {commissions.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="timeline card">
        <h2>Sənət Yolum — Qısa Timeline</h2>
        <ol>
          <li><strong>2018:</strong> İlk şəxsi kolleksiyamın yaradılması</li>
          <li><strong>2021:</strong> Regional qrup sərgilərində iştirak</li>
          <li><strong>2024:</strong> "Rənglərin Səssizliyi" şəxsi sərgisi</li>
        </ol>
      </div>

    </section>
  );
};

export default About;
