import React, { useEffect } from "react";
import "./MistingSystem.css";
const highlights = ["Smart Cooling", "Fine Mist Technology", "Outdoor Comfort"];
const features = [
  { image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7M4loOyOSDjOTWetlEGiHKyhYxc06JP10NnXhc1-bg0CsyJRxdycfzOIQ&s=10", title: "High-Pressure Pump Unit", text: "Efficient pumping system designed to generate fine mist for effective evaporative cooling." },
  { image: "https://m.media-amazon.com/images/I/61wh76DDOqL._AC_UF350,350_QL80_.jpg", title: "Precision Mist Nozzles", text: "Specialized nozzles distribute fine water droplets for uniform cooling across targeted areas." },
  { image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR319Ab-3SjVipHNHSjSkHTjy8q4CEqgliYJm9Hg9eLpde-A3Wal_U9M0-n&s=10", title: "SS / Nylon Piping Network", text: "Customized pipe layouts and nozzle placement according to site conditions and cooling requirements." },
  { image: "https://images.jdmagicbox.com/v2/comp/mumbai/t3/022pxx22.xx22.161212204505.k7t3/catalogue/alif-automation-and-controls-laxmi-baug-dharavi-mumbai-misting-system-manufacturers-yadq6am13t.jpg", title: "Control & Automation", text: "Optional timers, control panels and automatic operation for convenient system management." },
];
const places = [
  {
    title: "Hotels & Resorts",
    text: "Let your guests relax by the pool or in the lounge without feeling the heat.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBUx__PQkGElORwSrIkPsEc1ckcCVBAqfYYTKNAQhnEQ&s=10",
  },
  {
    title: "Restaurants & Cafés",
    text: "Keep outdoor tables comfortable, so people can sit back and enjoy their meal.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjYDqRlH-E6lsYKnOIZCLAsUkgwhPcW6CHafQ0c1LanQ&s=10",
  },
  {
    title: "Industrial Facilities",
    text: "Give your team some relief in sheds and busy work areas on hot days.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjSvdSpZ3WCP0dR2xoV0HTCX8CAYjnTZ2ezL01im1IqA&s=10",
  },
  {
    title: "Gardens & Homes",
    text: "Make your terrace, balcony or pergola a place you actually want to spend time in.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVrdCfECLtmY0DG7y1yu0dTB0thl_x_MXb8FKP3eaQmQ&s=10",
  },
  {
    title: "Construction Sites",
    text: "Settle the dust right where it rises, with misting aimed where you need it.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHHOlniWXdqxu8asbHjNBfPT5WUFx1gBFS3Mix5jpCdQ&s=10",
  },
  {
    title: "Nurseries & Greenhouses",
    text: "Help your plants thrive with gentle cooling and better control of humidity.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJv_1a8fbnW6e5cWKkw2hP8Cjr_cQj9hcBLlAH4xcQBQ&s=10",
  },
];
const benefits = [
  "Helps reduce perceived heat and improve outdoor comfort.",
  "Creates a refreshing atmosphere through fine evaporative mist.",
  "Supports targeted cooling in open and semi-open spaces.",
  "Can help suppress airborne dust in suitable applications.",
  "Customized installation according to site layout.",
  "Automated operation and timer-based controls available.",
  "Suitable for a wide range of commercial and landscape environments.",
];

// in sab par scroll karte waqt animation lagegi
const animatedItems =
  ".about-mist header, .about-mist__text p, .features h2, .features__card, .apps-title, .apps-intro, .apps-card, .benefits h2, .benefits li, .promo h2, .promo li";

export default function MistingSystem() {
  useEffect(() => {
    const items = document.querySelectorAll(animatedItems);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach((item) => {
      item.classList.add("hide");
      observer.observe(item);
    });

    return () => {
      observer.disconnect();
      items.forEach((item) => item.classList.remove("hide", "show"));
    };
  }, []);

  return (
    <>
    <section
      className="mist-banner mist-banner--gradient"
      style={{
        backgroundImage:
          "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbomyPIjouO8CPoSy7dDfekXKl7JLHdp8KLBfbwfSetKD7iWM1HDJF_Gk&s=10')",
      }}
    >
      <div className="mist-banner__content">
        <h1>Misting Cooling System</h1>
        <p>Stay cool with refreshing mist and comfortable outdoor spaces.</p>
      </div>
    </section>
      <section className="about-mist">
      <div className="about-mist__inner">
        <header>
          <p className="about-mist__title">Mist Cooling System</p>
          <p className="about-mist__company">
            GreenTech Solution Pvt. Ltd. | Advanced Misting &amp; Cooling Technology
          </p>
          <h2>Transform Hot Spaces into Cool &amp; Comfortable Environments</h2>
          <ul className="about-mist__highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </header>

        <div className="about-mist__text">
          <p>
            GreenTech Solution Pvt. Ltd. offers advanced Mist Cooling Systems designed to create refreshing, comfortable and pleasant environments in both residential and commercial spaces. Our misting system uses ultra-fine water droplets that evaporate quickly into the surrounding air, helping to reduce heat and improve overall outdoor comfort. Whether it is a beautiful garden, an outdoor restaurant, a café, a rooftop terrace, a resort or an open commercial space, our mist cooling solutions help make these areas more enjoyable during hot summer days.
          </p>
          <p>
            Our systems are designed to blend seamlessly with the surrounding architecture and landscape while providing effective cooling through evaporative technology. The fine mist creates a soft, refreshing atmosphere without the need for enclosed air-conditioned spaces. From small residential gardens to large commercial outdoor areas, we provide customized misting solutions according to the layout, requirements and design of each space.
          </p>
          <p>
            At GreenTech Solution Pvt. Ltd., we focus on combining modern cooling technology, practical design and efficient water usage. Our aim is to provide reliable mist cooling systems that enhance outdoor comfort while maintaining the natural beauty of the environment. With a focus on quality components, proper installation and customer satisfaction, we help transform ordinary outdoor spaces into refreshing and welcoming environments for families, guests, customers and visitors.
          </p>
        </div>
      </div>
    </section>
       <section className="features">
      <h2>System Features &amp; Technical Highlights</h2>
      <div className="features__grid">
        {features.map((f) => (
          <article className="features__card" key={f.title}>
            <img src={f.image} alt={f.title} />
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </section>

     <section className="apps">
      <h2 className="apps-title">Where our misting helps</h2>
      <p className="apps-intro">
        From a small balcony to a large work site, we help you stay cool and comfortable.
      </p>

      <div className="apps-grid">
        {places.map((place) => (
          <article className="apps-card" key={place.title}>
            <div className="apps-photo">
              {place.image && (
                <img src={place.image} alt={place.title} loading="lazy" />
              )}
            </div>
            <h3>{place.title}</h3>
            <p>{place.text}</p>
          </article>
        ))}
      </div>
    </section>
     <section className="benefits">
      <h2>Key Benefits</h2>
      <ul>
        {benefits.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <p className="benefits__note">
        Cooling performance depends on ambient temperature, humidity, ventilation, water quality, nozzle sizing and installation design. Fine mist systems perform best in relatively dry conditions.
      </p>
    </section>
    {/* promo */}
      <section className="promo">
      <p className="promo__company">🌿 GreenTech Solution Pvt. Ltd.</p>
      <h2>💦 Mist Cooling System – Beat the Heat Naturally!</h2>
      <p>Transform hot outdoor spaces into refreshing, comfortable environments with advanced fine mist cooling technology.</p>
      <ul><li>✔ High-Pressure Mist Cooling</li><li>✔ Fine Mist Nozzle Technology</li><li>✔ Customized SS &amp; Nylon Piping</li><li>✔ Automated Cooling Solutions</li><li>✔ Commercial &amp; Industrial Applications</li><li>✔ Dust Suppression Solutions</li></ul>
      <div className="promo__places"><span>🏨 Hotels</span><span>🍽️ Restaurants</span><span>🏢 Offices</span><span>🌳 Gardens</span><span>🏭 Industries</span><span>🏗️ Construction Sites</span></div>
      <p className="promo__tagline">Smart Cooling. Better Comfort. Refreshing Environments.</p>
    </section>
    </>
  );
}