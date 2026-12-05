import { useParams, Link } from "react-router-dom";

const cars = {
  r34: {
    name: "Nissan Skyline GT-R R34",
    code: "BNR34",
    year: "1999 — 2002",
    image: "/cars/r34.jpg",
    engine: "RB26DETT",
    power: "280 PS",
    drive: "ATTESA E-TS AWD",
    transmission: "6-speed manual",
    description:
      "Nissan Skyline GT-R R34 — одна из самых узнаваемых японских спортивных машин. Легендарный двигатель RB26DETT, полный привод и огромная культура тюнинга сделали её символом эпохи JDM.",
  },

  supra: {
    name: "Toyota Supra MK4",
    code: "A80",
    year: "1993 — 2002",
    image: "/cars/supra.jpg",
    engine: "2JZ-GTE",
    power: "280 PS (Japan spec)",
    drive: "Rear-wheel drive",
    transmission: "6-speed manual",
    description:
      "Toyota Supra A80 стала иконой японского автопрома благодаря двигателю 2JZ, заднему приводу и огромному потенциалу для тюнинга.",
  },

  rx7: {
    name: "Mazda RX-7",
    code: "FD3S",
    year: "1992 — 2002",
    image: "/cars/rx7.jpg",
    engine: "13B-REW",
    power: "280 PS (Japan spec)",
    drive: "Rear-wheel drive",
    transmission: "5-speed manual",
    description:
      "Mazda RX-7 FD — уникальный спортивный автомобиль с двухроторным двигателем Ванкеля. Лёгкий кузов и особенный характер сделали её настоящей легендой.",
  },

  "mark2-100": {
    name: "Toyota Mark II",
    code: "JZX100",
    year: "1996 — 2000",
    image: "/cars/mark2-100.jpg",
    engine: "1JZ-GTE",
    power: "280 PS (Japan spec)",
    drive: "Rear-wheel drive",
    transmission: "5-speed manual / 4-speed automatic",
    description:
      "Toyota Mark II JZX100 Tourer V — легендарный японский седан с турбированным двигателем 1JZ-GTE. Комфорт, задний привод и огромный потенциал для дрифта.",
  },

  "mark2-90": {
    name: "Toyota Mark II",
    code: "JZX90",
    year: "1992 — 1996",
    image: "/cars/mark2-90.jpg",
    engine: "1JZ-GTE",
    power: "280 PS (Japan spec)",
    drive: "Rear-wheel drive",
    transmission: "5-speed manual / 4-speed automatic",
    description:
      "Mark II JZX90 Tourer V — представитель золотой эпохи японских турбированных седанов. Двигатель 1JZ-GTE и задний привод сделали эту модель любимицей поклонников JDM.",
  },

  "chaser-100": {
    name: "Toyota Chaser",
    code: "JZX100",
    year: "1996 — 2001",
    image: "/cars/chaser-100.jpg",
    engine: "1JZ-GTE",
    power: "280 PS (Japan spec)",
    drive: "Rear-wheel drive",
    transmission: "5-speed manual / 4-speed automatic",
    description:
      "Toyota Chaser JZX100 Tourer V — один из главных символов японской дрифт-культуры. Мощный 1JZ-GTE, классический задний привод и узнаваемый силуэт.",
  },

  "chaser-90": {
    name: "Toyota Chaser",
    code: "JZX90",
    year: "1992 — 1996",
    image: "/cars/chaser-90.jpg",
    engine: "1JZ-GTE",
    power: "280 PS (Japan spec)",
    drive: "Rear-wheel drive",
    transmission: "5-speed manual / 4-speed automatic",
    description:
      "Chaser JZX90 Tourer V — настоящий представитель старой школы JDM. Турбированный двигатель 1JZ-GTE и задний привод подарили ему культовый статус.",
  },
};

function CarDetails() {
  const { id } = useParams();
  const car = cars[id];

  if (!car) {
    return (
      <div className="not-found">
        <h1>CAR NOT FOUND</h1>
        <Link to="/">Вернуться на главную</Link>
      </div>
    );
  }

  return (
    <main className="car-details">
      <nav className="details-nav">
        <Link className="logo" to="/">
          JDM<span>LEGENDS</span>
        </Link>

        <Link to="/" className="back-link">
          ← На главную
        </Link>
      </nav>

      <section className="details-hero">
        <img
  src={`${import.meta.env.BASE_URL}${car.image.replace(/^\//, "")}`}
  alt={car.name}
/>
        <div className="details-overlay"></div>

        <div className="details-title">
          <p className="eyebrow">{car.code} / JDM LEGEND</p>
          <h1>{car.name}</h1>
          <p>{car.year}</p>
        </div>
      </section>

      <section className="details-content">
        <p className="eyebrow">THE STORY BEHIND THE LEGEND</p>
        <h2>
          БОЛЬШЕ, ЧЕМ <span>АВТОМОБИЛЬ.</span>
        </h2>

        <p className="details-description">{car.description}</p>

        <h2 className="specs-title">ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ</h2>

        <div className="specs-grid">
          <div className="spec-card">
            <span>ENGINE</span>
            <strong>{car.engine}</strong>
          </div>

          <div className="spec-card">
            <span>POWER</span>
            <strong>{car.power}</strong>
          </div>

          <div className="spec-card">
            <span>DRIVETRAIN</span>
            <strong>{car.drive}</strong>
          </div>

          <div className="spec-card">
            <span>TRANSMISSION</span>
            <strong>{car.transmission}</strong>
          </div>
        </div>

        <Link to="/" className="primary-button details-button">
          ← Вернуться к легендам
        </Link>
      </section>
    </main>
  );
}

export default CarDetails;
