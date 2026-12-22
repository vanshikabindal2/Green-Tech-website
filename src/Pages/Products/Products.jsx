

import React from "react";
import "./Products.css";
import { Link } from "react-router-dom";

// import outdoorwall from "../../assets/outdoorwall.jpg";
// import indoorwall from "../../assets/indoorwall.jpg";
// import pvcplanter from "../../assets/pvcplanter.jpg";
// import greenwall from "../../assets/greenwall.jpg";
// import biopanel from "../../assets/biopanel.jpg";
// import artificialgrass from "../../assets/artificialgrass.jpg";
// import terracegarden from "../../assets/terracegarden.jpg";
// import herowall from "../../assets/herowall.jpg";
import mistingsystem5 from '../../assets/mistingsystem5.jpg'
import artifical_verticalgarden8 from '../../assets/artifical-verticalgarden8.webp'
import artifical_verticalgarden9 from '../../assets/artifical-verticalgarden9.jpg'
import artifical_verticalgarden12 from '../../assets/artifical-verticalgarden12.webp'
import verticalgarden3 from '../../assets/verticalgarden3.jpg'
import verticalgarden9 from '../../assets/verticalgarden9.jpeg'
import verticalgarden10  from '../../assets/verticalgarden10.jpg'
import verticalgarden14 from '../../assets/verticalgarden11.jpg'
const products = [
  {
    id: 1,
    name: "Resturaunt Misting System",
    image: mistingsystem5,
    description:    "Outdoor cooling misting system with fine water spray, durable fittings and efficient temperature control.",

    price: "₹850",
    unit: "per sq ft",
  },
  {
    id: 2,
    name: "Bio-Felt-Outdoor-Wall-Garden",
    image: verticalgarden3,
    description:
      "Complete bio wall design, professional installation, regular plant care and annual maintenance services for outdoor spaces.",
    price: "₹1,200",
    unit: "per sq ft",
  },
  {
    id: 3,
    name: "Natural-vertical-green-garden",
    image: verticalgarden9,
    description:
      "Premium indoor vertical garden featuring natural plants, integrated LED grow lights, and elegant modern design for interiors.",
    price: "₹950",
    unit: "per sq ft",
  },
  {
    id: 4,
    name: "Urban-plants-vertical-garden",
    image: verticalgarden10,
    description:
      "Modular PVC pots mounted on durable wire frames, offering lightweight structure, easy installation, simple maintenance.",
    price: "₹450",
    unit: "per sq ft",
  },
  {
    id: 5,
    name: "Muhil-Artifical-Garden-Wall-Mat",
    image: artifical_verticalgarden8,
    description:
      "Pre-planted modular bio panels for quick installation and beautiful green walls within hours.",
    price: "₹1,400",
    unit: "per panel (2x2 ft)",
  },
  {
    id: 6,
    name: "Artifical-Vertical-Bio-Wall",
    image: artifical_verticalgarden9,
    description:
      "Zero-maintenance artificial grass walls with decorative flowers and lasting greenery for modern spaces.",
    price: "₹180",
    unit: "per sq ft",
  },
  {
    id: 7,
    name: "Artifical-Wall-Grass",
    image: artifical_verticalgarden12,
    description:
      "Artificial grass wall featuring durable materials, elegant greenery, and a beautiful finish for exterior spaces.",
    price: "₹1,350",
    unit: "per sq ft",
  },
  {
    id: 8,
    name: "Natural-Outdoor-Vertical-Garden",
    image: verticalgarden14,
    description:
      "Natural outdoor vertical garden with lush plants, premium planters, and professional installation.",
    price: "₹350",
    unit: "per sq ft",
  },
];

const Products = () => {
  return (
    <section className="products-section">
      <div className="products-heading">
        <span className="products-tag">OUR COLLECTION</span>

        <h1>Premium Wall Solutions</h1>

        <p>
          Choose from our carefully curated selection of vertical
          garden systems for every space and budget.
        </p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="product-content">
              <h3>{product.name}</h3>

              <p className="product-description">
                {product.description}
              </p>

              <div className="product-price">
                <h2>{product.price}</h2>
                <span>{product.unit}</span>
              </div>

              <Link
                to="/getquote"
                state={{ service: product }}
                className="quote-btn"
              >
                Get Quote
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
