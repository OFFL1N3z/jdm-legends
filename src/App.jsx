import "./index.css";
import { Link } from "react-router-dom";
import Reveal from "./components/Reveal.jsx";

const cars = [
  {
    id: "r34",
    name: "Nissan Skyline GT-R R34",
    year: "1999 — 2002",
    code: "BNR34",
    image: `${import.meta.env.BASE_URL}cars/r34.jpg`,
    description: "Легенда японского автопрома. Godzilla возвращается.",
    number: "01",
  },
  {
    id: "supra",
    name: "Toyota Supra MK4",
    year: "1993 — 2002",
    code: "A80",
    image: `${import.meta.env.BASE_URL}cars/supra.jpg`,
    description: "Икона скорости, мощности и японского тюнинга.",
    number: "02",
  },
  {
    id: "rx7",
    name: "Mazda RX-7",
    year: "1992 — 2002",
    code: "FD3S",
    image: `${import.meta.env.BASE_URL}cars/rx7.jpg`,
    description: "Роторный характер. Неповторимый силуэт.",
    number: "03",
  },
  {
    id: "mark2-100",
    name: "Toyota Mark II",
    year: "1996 — 2000",
    code: "JZX100",
    image: `${import.meta.env.BASE_URL}cars/mark2-100.jpg`,
    description: "Комфорт бизнес-класса и характер настоящего JDM.",
    number: "04",
  },
  {
    id: "mark2-90",
    name: "Toyota Mark II",
    year: "1992 — 1996",
    code: "JZX90",
    image: `${import.meta.env.BASE_URL}cars/mark2-90.jpg`,
    description: "Классический японский седан с большим потенциалом.",
    number: "05",
  },
  {
    id: "chaser-100",
    name: "Toyota Chaser",
    year: "1996 — 2001",
    code: "JZX100",
    image: `${import.meta.env.BASE_URL}cars/chaser-100.jpg`,
    description: "Легендарный седан с дерзким спортивным характером.",
    number: "06",
  },
  {
    id: "chaser-90",
    name: "Toyota Chaser",
    year: "1992 — 1996",
    code: "JZX90",
   image: `${import.meta.env.BASE_URL}cars/chaser-90.jpg`,
    description: "Одна из самых любимых легенд японской уличной культуры.",
    number: "07",
  },
];

function App() {
  return (
    <main>
      <nav className="navbar">
       <a className="logo" href="#">
  JDM<span>ЛЕГЕНДЫ</span>
</a>

<div className="nav-links">
  <a href="#home">Главная</a>
  <a href="#legends">Легенды</a>
  <a href="#about">О проекте</a>
</div>

<a className="nav-button" href="#legends">
  Исследовать <span>↗</span>
</a>
      </nav>

      <section className="hero" id="home">
  <div className="hero-glow"></div>

  <div className="hero-content">
    <p className="eyebrow">
      <span></span> ЛЕГЕНДЫ ЯПОНСКОГО АВТОПРОМА
    </p>

    <h1>
      РОЖДЕНЫ
      <br />
      БЫТЬ <span>ЛЕГЕНДАМИ.</span>
    </h1>

    <p className="hero-description">
      Истории машин, которые изменили автомобильный мир.
      Японская культура. Легендарные двигатели. Настоящий характер.
    </p>

    <div className="hero-actions">
      <a className="primary-button" href="#legends">
        Смотреть автомобили <span>↗</span>
      </a>
      <a className="secondary-button" href="#about">
        Наша история
      </a>
    </div>
  </div>

  <div className="hero-bottom">
    <span>35° 41' 22.2" N — ТОКИО, ЯПОНИЯ</span>
    <span>СОЗДАНО В СТРАНЕ ВОСХОДЯЩЕГО СОЛНЦА</span>
  </div>

  <div className="hero-number">01 / 03</div>
</section>

      <section className="legends section" id="legends">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE MACHINES THAT MADE HISTORY</p>
            <h2>ЯПОНСКИЕ <span>ЛЕГЕНДЫ</span></h2>
          </div>
          <p className="section-note">
            Не просто автомобили.
            <br />
            Это целая эпоха.
          </p>
        </div>
   
   <div className="car-grid">
  {cars.map((car) => (
    <Reveal key={car.code}>
      <Link
        to={`/car/${car.id}`}
        className="car-card"
      >
        <div className="car-visual">
          <img src={car.image} alt={car.name} />
          <span className="car-number">{car.number}</span>
          <span className="car-code">{car.code}</span>
        </div>

        <div className="car-info">
          <p>{car.year}</p>
          <h3>{car.name}</h3>
          <span>{car.description}</span>
        </div>
      </Link>
    </Reveal>

  ))}


        
        </div>
      </section>

      <section className="about section" id="about">
        <p className="eyebrow">MORE THAN JUST CARS</p>
        <h2>КУЛЬТУРА, КОТОРАЯ <span>НЕ УМИРАЕТ.</span></h2>
        <p>
          JDM LEGENDS — место, посвящённое японским автомобилям,
          их истории и людям, которые сделали их культовыми.
        </p>
      </section>

      <footer className="footer">
        <a className="logo" href="#home">
          JDM<span>LEGENDS</span>
        </a>
        <p>BUILT WITH PASSION. INSPIRED BY JAPAN.</p>
        <span>© 2026 JDM LEGENDS</span>
      </footer>
    </main>
  );
}

export default App;
