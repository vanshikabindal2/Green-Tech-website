

import React from "react";
import "./Products.css";
import { Link } from "react-router-dom";

import office5 from "../../assets/office5.jpeg";
import mistingsystem5 from "../../assets/mistingsystem5.jpg";


const products = [
  {
    id: 1,
    name: "Restaurant Misting System",
    image: mistingsystem5,
    description:
      "Outdoor cooling misting system with fine water spray, durable fittings and efficient temperature control.",
    price: "₹85,000",
  
    category: "misting",
  },
  {
    id: 2,
    name: "Dust Suppression",
    image: office5,
    description:
      "Advanced dust suppression systems designed to control airborne dust and create healthier environments in industrial and commercial spaces.",
    price: "₹2,00,000",
   
    category: "misting",
  },
  {
    id: 3,
    name: "Construction Demolition",
    image:
      "https://bosstek.com/wp-content/uploads/2014/03/Adamo-Demolition-DustBoss-Dust-Suppression-Cannon-Mobile.jpg",
    description:
      "Advanced misting solutions for construction and demolition sites, helping control airborne dust and improve surrounding air quality.",
    price: "₹2,50,000",
    
    category: "misting",
  },
  {
    id: 4,
    name: "Residential Entrance",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc1FT7Hbwwi_4nRxdRfOwtWB9siLV5c8Lr9LleHQBqTW5rajOvzmt8tgpm&s=10',
    description:
      "Enhance the beauty of residential entrances with lush greenery, creating a fresh, welcoming, and elegant first impression for every home.",
    price: "₹65,000",
  
    category: "misting",
  },
  {
    id: 5,
    name: "Outdoor & Indoor Vertical Garden",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTasSsorVTzEnmDSZxUM1tEJR8QQPC39lFBrID5VT_Pnd8Oa_NeCcTRNEA&s=10',
    description:
      "Pre-designed modular green panels for quick installation and beautiful green walls in indoor and outdoor spaces.",
    price: "₹500",
    unit: "per sq ft",
    category: "vertical-garden",
  },
  {
    id: 6,
    name: "Commerical Vertical Garden",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcCmZEdJYSkt087dFURBvtf4ybXlW8lPSqJYeh6wXoJg&s=10",
    description:
      "Low-maintenance artificial greenery walls with decorative foliage and flowers for modern spaces.",
    price: "₹650",
    unit: "per sq ft",
    category: "vertical-garden",
  },
  {
    id: 7,
    name: "Industrial Vertical Garden",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcXdYldUZcAsTGRZiS_4D7vui_7zz94O--1Mf3UKh2hTDxtnwSEgkuA8g&s=10',
    description:
      "Artificial grass wall featuring durable materials, elegant greenery and a beautiful finish for exterior spaces.",
    price: "₹550",
    unit: "per sq ft",
    category: "vertical-garden",
  },
  {
    id: 8,
    // name: "Residence Vertical Garden",
    name: "Artifical Vertical Garden",
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/6/521589482/AR/VM/HW/11989937/vertical-gardening-services-500x500.jpg',
    description:"Artificial vertical garden with realistic greenery, premium artificial plants, low-maintenance spaces.",
    price: "₹600",
    unit: "per sq ft",
    category: "artifical-garden",
  },
];

const Products = () => {
  return (
    <section className="products-section">
      <div className="products-heading">
        <span className="products-tag">OUR COLLECTION</span>

        <h1>Premium Wall & Outdoor Solutions</h1>

        <p>
          Explore our mist cooling, dust suppression and vertical
          garden solutions for residential and commercial spaces.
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

              <div className="product-actions">
                <Link
                  to="/getquote"
                  state={{ service: product }}
                  className="quote-btn"
                >
                  Get Quote
                </Link>
{/* <Link
  to={
    product.category === "misting"
      ? "/misting-system"
      : "/vertical-garden"
  }
  state={{ service: product }}
  className="more-btn"
>
  More →
</Link> */}
<Link
  to={
    product.category === "misting"
      ? "/misting-system"
      : product.category === "artifical-garden"
      ? "/artifical-garden"
      : "/vertical-garden"
  }
  state={{ service: product }}
  className="more-btn"
>
  More →
</Link>
                {/* <Link
                  to={`/more/${product.category}`}
                  state={{ service: product }}
                  className="more-btn"
                >
                  More →
                </Link> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;