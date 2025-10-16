import React from 'react';
import './Home.css';


const lowerImages = [
  {
    src: 'https://i.pinimg.com/736x/3b/e9/c0/3be9c0207219b7846728cc7c72472c7d.jpg',
    info: '3D paint tablosudur, çox kreativ bir işdir.'
  },
  
  {
    src: 'https://i.pinimg.com/736x/57/cb/7b/57cb7b7eea2b176eeb827e7b1c6705ea.jpg',
    info: '“Rəssamın fırça zərbələri detal və formaya xüsusi diqqət göstərir.”'
  },
  {
    src: 'https://i.pinimg.com/736x/af/e1/6a/afe16a9173342be2ab7f4dda252c523b.jpg',
    info: 'Minimalist rəsm nümunəsidir, motivasiya yaradır.'
  },
  {
    src: 'https://i.pinimg.com/736x/ce/4a/9c/ce4a9c1f1c82b8af4e2001cf019144e9.jpg',
    info: 'Modern art stilində hazırlanmış rəsm.'
  },
  
  {
    src: 'https://i.pinimg.com/736x/35/d8/43/35d8430d11f12aafcc6555d2ca2f8d67.jpg',
    info: 'Abstrakt dizayn, rəng və kompozisiya ilə ilham verir.'
  },
 {
    src: 'https://i.pinimg.com/1200x/b0/ae/2f/b0ae2f10b225d5ef3e7f086c722e4a85.jpg',
    info: 'Fırçanın hər hərəkəti əsərin harmoniyasını formalaşdırır.'
  },
   {
    src: 'https://i.pinimg.com/736x/62/64/67/626467495280acd2f0998510f9ff85ac.jpg',
    info: 'Klassik motivlərlə işlənmiş tablolar.'
  }
];

const Home = () => {
  return (
    <div className="home-container">
      <div className="upper-section">
        <div className="left-image">
          <img src='https://i.pinimg.com/736x/71/be/a9/71bea91701c41b5073c651038bb0a6c7.jpg' alt="Ressamlıq" />
        </div>
        <div className="right-text">
          <p>“Rəssamlıq ruhun dili, hər fırça zərbəsi bir hekayə danışır.”</p>
          <p>“Yaradıcı olmaq sərhədsiz düşünmək deməkdir.”</p>
          <p>“Rənglər sizin emosiyalarınızı ifadə edən ən güclü vasitədir.”</p>
          <p>“Hər əsər bir motivasiya, hər tablo bir ilhamdır.”</p>
          <p>“İncəsənət hər zaman insanı düşündürən və ruhlandıran bir yoldur.”</p>
        </div>
      </div>

      <div className="lower-grid">
        {lowerImages.map((item, idx) => (
          <div className="grid-item" key={idx}>
            <img src={item.src} alt={`Gallery ${idx + 1}`} />
            <div className="overlay">
              <p>{item.info}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
