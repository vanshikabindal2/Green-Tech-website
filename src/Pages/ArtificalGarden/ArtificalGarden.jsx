import React, { useEffect } from "react";
import "./ArtificalGarden.css";

const bannerImage =
  "https://artificialverticalgarden.in/_next/image?url=%2Fimages%2Fprocess%2Fstep-5.webp&w=3840&q=75";

const highlights = [
  "Custom Artificial Garden Design",
  "Indoor & Outdoor Greenery",
  "No Watering Needed",
];

const places = [
  {
    title: "Hotels & Resorts",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0OtPAzw-J9Wu6Gd0wvfUPYQJjEiWasEn3Jii5yfq2rr30R4xddmZZz2WS&s=10",
    text: "Welcome guests with lush artificial green walls and plants in lobbies, lounges and poolside areas.",
  },
  {
    title: "Restaurants & Cafes",
    image:
      "https://i.pinimg.com/236x/0b/a8/45/0ba8454bf1f6763fc06732f1890c3545.jpg",
    text: "Create attractive dining areas and photo corners with artificial greenery that needs no watering.",
  },
  {
    title: "Offices",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcGQtEh1aO3CT3qAE7HctIpY_yZ-FaJxwUCzu06cxe9KV6RiZfMoSVJqfO&s=10",
    text: "Give receptions, meeting rooms and workspaces a natural look with very little upkeep.",
  },
  {
    title: "Homes & Balconies",
    image:
      "https://assets.architecturaldigest.in/photos/6a2be63eb0c13848a835cfc6/16:9/w_1620,h_911,c_limit/cover%20image%20template%205%20(1).jpg",
    text: "Decorate balconies, terraces and living rooms with artificial grass, plants and green wall panels.",
  },
  {
    title: "Building Exteriors",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpWN3G3HgWp9sepOF608FikyicVzwAIFstp5YErYF6jUVLYXKofeLk0_DM&s=10",
    text: "Dress up plain exterior walls with artificial foliage panels suited for outdoor use.",
  },
  {
    title: "Shopping Malls & Showrooms",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9hd1LaXvPaQ_vIO6QKHpsWlpVQMnY3jXwRDNakehDLZPSy_mFknMITPI&s=10",
    text: "Enhance shopping malls, showrooms and retail spaces with attractive green walls that create a fresh, modern and welcoming atmosphere.",
  },
];

const features = [
  "Artificial Green Wall Panels & Foliage Mats",
  "Artificial Grass for Lawns, Terraces & Balconies",
  "Indoor & Outdoor Grade Material Options",
  "Customized Design & Professional Installation",
];

const benefits = [
  "Needs no watering, soil or sunlight to stay green.",
  "No trimming, fertilizer or plant care required.",
  "Keeps a fresh look in every season.",
  "Easy to clean with light dusting or washing, as suited to the material.",
  "Customized design according to wall, floor and layout size.",
  "Works in shaded areas where natural plants struggle.",
  "Suitable for homes, offices, hotels and commercial spaces.",
];

const services = [
  "Artificial Vertical Gardens",
  "Artificial Green Wall Panels",
  "Artificial Grass Installation",
  "Artificial Plants & Décor",
  "Customized Garden Design",
  "Cleaning & Maintenance Support",
];

const promoPlaces = [
  "🏨 Hotels",
  "🍽️ Restaurants",
  "🏢 Offices",
  "🏡 Homes",
  "🌳 Terraces",
  "🛍️ Commercial Spaces",
];

// Scroll karne par in elements par animation chalegi
const animatedItems =
  ".about h3, .about-company, .about h2, .about-tags, .about-text p, .key-features h2, .key-features li, .places h2, .places-intro, .place-card, .garden-benefits h2, .garden-benefits li, .garden-benefits p, .garden-promo h2, .garden-promo li";

export default function ArtificialGarden() {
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
          <h1>Artificial Garden</h1>
          <p>
            Enjoy lush, green spaces all year round with customized artificial
            garden solutions.
          </p>
        </div>
      </section>

      <section className="about">
        <h3>Artificial Garden</h3>
        <p className="about-company">
          GreenTech Solution Pvt. Ltd. | Artificial Garden Design &amp;
          Installation
        </p>
        <h2>Greenery That Stays Fresh, Without the Upkeep</h2>

        <ul className="about-tags">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="about-text">
          <p>
            GreenTech Solution Pvt. Ltd. creates beautiful artificial gardens
            for homes, balconies, restaurants, hotels, offices and commercial
            buildings. With artificial green walls, grass and plants, you can
            give any space a fresh and welcoming look without soil, watering or
            regular gardening.
          </p>
          <p>
            Every space is different. We plan each artificial garden according
            to its size, usage, sun exposure and surrounding design. From a
            small balcony corner to a large feature wall or terrace lawn, we
            offer customized solutions that complement your interiors and
            exteriors.
          </p>
          <p>
            We focus on quality materials and neat, professional installation.
            Our aim is to give you green spaces that look natural, are easy to
            maintain and remain attractive for your family, guests and
            customers.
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
        <h2>Where Our Artificial Gardens Work Best</h2>
        <p className="places-intro">
          From small balconies to large commercial walls, our artificial garden
          solutions bring a green look to different types of spaces.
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
          GreenTech Solution Pvt. Ltd. offers customized artificial garden
          solutions with professional installation and maintenance support for
          indoor and outdoor spaces.
        </p>
      </section>

      <section className="garden-promo">
        <p className="promo-company">🌿 GreenTech Solution Pvt. Ltd.</p>
        <h2>🌱 Artificial Garden – Evergreen Beauty for Every Space!</h2>
        <p>
          Transform ordinary walls, balconies and terraces into beautiful green
          spaces with artificial garden solutions.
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
          Always Green. Easy to Maintain. Beautiful Spaces.
        </p>
      </section>
    </>
  );
}