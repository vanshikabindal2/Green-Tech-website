import React, { useEffect } from "react";
import "./VerticalGarden.css";

const bannerImage =
  "https://greenspacedesigns.in/assets/v6/concepts/reception-organic-1280.jpg";

const highlights = [
  "Custom Garden Design",
  "Indoor & Outdoor Walls",
  "Space-Saving Greenery",
];

const places = [
  {
    title: "Hotels & Resorts",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHNqB7yeAAqlqNKWG2YX3y1uEfXyYfOVbAgTx1XfcpA0wqtMkIVoqjkSc&s=10",
    text: "Create a welcoming atmosphere with beautiful green walls in hotel lobbies, lounges and poolside areas.",
  },
  {
    title: "Restaurants & Cafés",
    image:
      "https://designerplants.com/cdn/shop/articles/outdoor-cafe-tables-with-vertical-garden_c45ec05c-2ec1-4635-9d73-b61b496dd56e.jpg?v=1785331375",
    text: "Add a refreshing touch of greenery to dining areas, outdoor seating and attractive café corners.",
  },
  {
    title: "Offices",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2Czw_HfSv36cIZaqD8w-3BNUexgye1Eu-UrUHPyPgBF2KUAJMeMpISp8&s=10",
    text: "Bring a natural and calming look to office receptions, meeting rooms and modern workspaces.",
  },
  {
    title: "Homes & Balconies",
    image:
      "https://greenwall.co.in/_next/image?url=%2Fmedia%2Fgreenwall%2Fbalcony-lounge-wall%2F32.webp&w=3840&q=75&dpl=dpl_2PREVGXL2VVrt1VRgoS5GambhhDE",
    text: "Make the most of limited space with beautiful vertical greenery for balconies, terraces and home walls.",
  },
  {
    title: "Building Exteriors",
    image:
      "https://images.adsttc.com/media/images/5e44/1615/3312/fd63/8800/0002/medium_jpg/jakob-rope-systems-applications-greening-interior-webnet-boston.jpg?1581520398",
    text: "Transform plain exterior walls into attractive green features that enhance the appearance of buildings.",
  },
  {
    title: "Industrial Spaces",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9hd1LaXvPaQ_vIO6QKHpsWlpVQMnY3jXwRDNakehDLZPSy_mFknMITPI&s=10",
    text: "Add greenery to industrial entrances, reception areas and commercial facilities with customized wall designs.",
  },
];

const features = [
  "Modular Bio Wall Panels & Vertical Planting Systems",
  "Natural Plants & Artificial Green Wall Options",
  "Integrated Drip Irrigation for Natural Gardens",
  "Customized Design, Installation & Maintenance",
];

const benefits = [
  "Makes efficient use of vertical and unused wall spaces.",
  "Enhances the beauty of indoor and outdoor areas.",
  "Helps reduce heat around natural planted walls.",
  "Creates a refreshing and visually appealing environment.",
  "Customized design according to wall size and layout.",
  "Natural and artificial greenery options available.",
  "Suitable for homes, offices, hotels and commercial spaces.",
];

const services = [
  "Natural Vertical Gardens",
  "Artificial Green Wall Panels",
  "Indoor & Outdoor Greenery",
  "Customized Vertical Garden Design",
  "Professional Installation Services",
  "Plant Care & Annual Maintenance",
];

const promoPlaces = [
  "🏨 Hotels",
  "🍽️ Restaurants",
  "🏢 Offices",
  "🏡 Homes",
  "🌳 Landscapes",
  "🛍️ Commercial Spaces",
];

// Scroll karne par in elements par animation chalegi
const animatedItems =
  ".about h3, .about-company, .about h2, .about-tags, .about-text p, .key-features h2, .key-features li, .places h2, .places-intro, .place-card, .garden-benefits h2, .garden-benefits li, .garden-benefits p, .garden-promo h2, .garden-promo li";

export default function VerticalGarden() {
  useEffect(() => {
    const items = document.querySelectorAll(animatedItems);

    // Element screen par dikhte hi use show kar do (sirf ek baar)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((item) => {
      item.classList.add("fade-up");
      observer.observe(item);
    });

    return () => {
      observer.disconnect();
      items.forEach((item) => item.classList.remove("fade-up", "visible"));
    };
  }, []);

  return (
    <>
      <section
        className="banner"
        style={{ backgroundImage: `url("${bannerImage}")` }}
      >
        <div className="banner-content">
          <h1>Vertical Garden</h1>
          <p>
            Transform your walls into lush, beautiful green spaces with
            customized vertical garden solutions.
          </p>
        </div>
      </section>

      <section className="about">
        <h3>Vertical Garden</h3>
        <p className="about-company">
          GreenTech Solution Pvt. Ltd. | Vertical Garden Design &amp;
          Installation
        </p>
        <h2>Turn Plain Walls into Beautiful Green Spaces</h2>

        <ul className="about-tags">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="about-text">
          <p>
            GreenTech Solution Pvt. Ltd. brings nature closer to your everyday
            spaces with beautifully designed vertical gardens. Our natural and
            artificial green wall solutions transform plain walls into
            attractive green features without taking up much floor space.
            Whether it is a home balcony, restaurant, hotel, office or
            commercial building, a vertical garden can give the space a fresh
            and welcoming look.
          </p>
          <p>
            Every space has its own style and requirements. We design vertical
            gardens according to wall size, sunlight, available space and
            surrounding architecture. From artificial foliage panels to natural
            plant walls, we offer customized solutions that complement your
            interior or exterior design. Drip irrigation options can also be
            included for convenient watering and controlled water usage.
          </p>
          <p>
            At GreenTech Solution Pvt. Ltd., we focus on quality materials,
            professional installation and long-term garden care. Our aim is to
            create beautiful green walls that are practical, visually appealing
            and easy to maintain. With suitable plant selection and thoughtful
            design, we help turn unused walls into refreshing green spaces for
            families, guests and customers.
          </p>
        </div>
      </section>

      <section className="key-features">
        <h2>Key Features</h2>
        <ul>
          {features.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="places">
        <h2>Where Our Vertical Gardens Work Best</h2>
        <p className="places-intro">
          From small balconies to large commercial walls, our vertical garden
          solutions bring greenery to different types of spaces.
        </p>

        <div className="places-grid">
          {places.map((place) => (
            <div className="place-card" key={place.title}>
              <img src={place.image} alt={place.title} loading="lazy" />
              <h3>{place.title}</h3>
              <p>{place.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="garden-benefits">
        <h2>Key Benefits</h2>
        <ul>
          {benefits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          GreenTech Solution Pvt. Ltd. offers customized vertical garden
          solutions with professional installation, natural and artificial
          greenery options, and maintenance services for indoor and outdoor
          spaces.
        </p>
      </section>

      <section className="garden-promo">
        <p className="promo-company">🌿 GreenTech Solution Pvt. Ltd.</p>
        <h2>🌱 Vertical Garden – Bring Greenery to Every Wall!</h2>
        <p>
          Transform ordinary walls into beautiful green spaces with premium
          natural and artificial vertical garden solutions.
        </p>

        <ul className="promo-points">
          {services.map((item) => (
            <li key={item}>✔ {item}</li>
          ))}
        </ul>

        <ul className="promo-tags">
          {promoPlaces.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="promo-tagline">
          Beautiful Green Walls. Smarter Space Utilization. Refreshing
          Environments.
        </p>
      </section>
    </>
  );
}