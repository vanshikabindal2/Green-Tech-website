

// import React from "react";
// import "./Products.css";
// import { Link } from "react-router-dom";

// import office5 from '../../assets/office5.jpeg'
// import mistingsystem5 from '../../assets/mistingsystem5.jpg'
// import artifical_verticalgarden8 from '../../assets/artifical-verticalgarden8.webp'
// import artifical_verticalgarden12 from '../../assets/artifical-verticalgarden12.webp'
// import verticalgarden3 from '../../assets/verticalgarden3.jpg'
// import verticalgarden9 from '../../assets/verticalgarden9.jpeg'
// import verticalgarden10  from '../../assets/verticalgarden10.jpg'
// import verticalgarden14 from '../../assets/verticalgarden11.jpg'
// const products = [
//   {
//     id: 1,
//     name: "Resturaunt Misting System",
//     image: mistingsystem5,
//     description:    "Outdoor cooling misting system with fine water spray, durable fittings and efficient temperature control.",
//     price: "₹850",
//     unit: "per sq ft",
//   },
//   {
//     id: 2,
//     name: "Dust Suppression",
//     image: verticalgarden3,
//     description:
//       "Complete bio wall design, professional installation, regular plant care and annual maintenance services for outdoor spaces.",
//     price: "₹1,200",
//     unit: "per sq ft",
//   },
//   {
//     id: 3,
//     name: "Natural-Vertical-Green-Garden",
//     image: verticalgarden9,
//     description:
//       "Premium indoor vertical garden featuring natural plants, integrated LED grow lights, and elegant modern design for interiors.",
//     price: "₹950",
//     unit: "per sq ft",
//   },
//   {
//     id: 4,
//     name: "Urban-Plants-Vertical-Garden",
//     image: verticalgarden10,
//     description:
//       "Modular PVC pots mounted on durable wire frames, offering lightweight structure, easy installation, simple maintenance.",
//     price: "₹450",
//     unit: "per sq ft",
//   },
//   {
//     id: 5,
//     name: "Artifical-Garden-Wall-Mat",
//     image: artifical_verticalgarden8,
//     description:
//       "Pre-planted modular bio panels for quick installation and beautiful green walls within hours.",
//     price: "₹1,400",
//     unit: "per panel (2x2 ft)",
//   },
//   {
//     id: 6,
//     name: "Artifical Vertical Bio Wall",
//     image: 'https://www.chhajedgarden.com/cdn/shop/products/81o0ujtg8zl._sl1280__6_1245x700.jpg?v=1618551376',
//     description:
//       "Zero-maintenance artificial grass walls with decorative flowers and lasting greenery for modern spaces.",
//     price: "₹180",
//     unit: "per sq ft",
//   },
//   {
//     id: 7,
//     name: "Artifical Wall Work",
//     image: artifical_verticalgarden12,
//     description:
//       "Artificial grass wall featuring durable materials, elegant greenery, and a beautiful finish for exterior spaces.",
//     price: "₹1,350",
//     unit: "per sq ft",
//   },
//   {
//     id: 8,
//     name: "Natural-Outdoor-Vertical-Garden",
//     image: verticalgarden14,
//     description:
//       "Natural outdoor vertical garden with lush plants, premium planters, and professional installation.",
//     price: "₹350",
//     unit: "per sq ft",
//   },
// ];

// const Products = () => {
//   return (
//     <section className="products-section">
//       <div className="products-heading">
//         <span className="products-tag">OUR COLLECTION</span>

//         <h1>Premium Wall Solutions</h1>

//         <p>
//           Choose from our carefully curated selection of vertical
//           garden systems for every space and budget.
//         </p>
//       </div>

//       <div className="products-grid">
//         {products.map((product) => (
//           <div className="product-card" key={product.id}>
//             <div className="product-image">
//               <img src={product.image} alt={product.name} />
//             </div>

//             <div className="product-content">
//               <h3>{product.name}</h3>

//               <p className="product-description">
//                 {product.description}
//               </p>

//               <div className="product-price">
//                 <h2>{product.price}</h2>
//                 <span>{product.unit}</span>
//               </div>

//               <Link
//                 to="/getquote"
//                 state={{ service: product }}
//                 className="quote-btn"
//               >
//                 Get Quote
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Products;


import React from "react";
import "./Products.css";
import { Link } from "react-router-dom";

import office5 from "../../assets/office5.jpeg";
import mistingsystem5 from "../../assets/mistingsystem5.jpg";
import artifical_verticalgarden8 from "../../assets/artifical-verticalgarden8.webp";
import artifical_verticalgarden12 from "../../assets/artifical-verticalgarden12.webp";
import verticalgarden10 from "../../assets/verticalgarden10.jpg";
import verticalgarden14 from "../../assets/verticalgarden11.jpg";

const products = [
  {
    id: 1,
    name: "Restaurant Misting System",
    image: mistingsystem5,
    description:
      "Outdoor cooling misting system with fine water spray, durable fittings and efficient temperature control.",
    price: "₹850",
    unit: "per sq ft",
    category: "misting",
  },
  {
    id: 2,
    name: "Dust Suppression",
    image: office5,
    description:
      "Advanced dust suppression systems designed to control airborne dust and create healthier environments in industrial and commercial spaces.",
    price: "₹1,200",
    unit: "per sq ft",
    category: "misting",
  },
  {
    id: 3,
    name: "Construction Demolition",
    image:
      "https://bosstek.com/wp-content/uploads/2014/03/Adamo-Demolition-DustBoss-Dust-Suppression-Cannon-Mobile.jpg",
    description:
      "Advanced misting solutions for construction and demolition sites, helping control airborne dust and improve surrounding air quality.",
    price: "₹950",
    unit: "per sq ft",
    category: "misting",
  },
  {
    id: 4,
    name: "Residential Entrance",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc1FT7Hbwwi_4nRxdRfOwtWB9siLV5c8Lr9LleHQBqTW5rajOvzmt8tgpm&s=10',
    description:
      "Enhance the beauty of residential entrances with lush greenery, creating a fresh, welcoming, and elegant first impression for every home.",
    price: "₹450",
    unit: "per sq ft",
    category: "misting",
  },
  {
    id: 5,
    name: "Outdoor Vertical Garden",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTasSsorVTzEnmDSZxUM1tEJR8QQPC39lFBrID5VT_Pnd8Oa_NeCcTRNEA&s=10',
    description:
      "Pre-designed modular green panels for quick installation and beautiful green walls in indoor and outdoor spaces.",
    price: "₹1,400",
    unit: "per panel (2x2 ft)",
    category: "vertical-garden",
  },
  {
    id: 6,
    name: "Commerical Vertical Garden",
    image:
      "https://ulandgreen.com/wp-content/uploads/2026/05/artificial-vertical-garden-guide-for-commercial-projects.jpg",
    description:
      "Low-maintenance artificial greenery walls with decorative foliage and flowers for modern spaces.",
    price: "₹180",
    unit: "per sq ft",
    category: "vertical-garden",
  },
  {
    id: 7,
    name: "Industrial Vertical Garden",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcXdYldUZcAsTGRZiS_4D7vui_7zz94O--1Mf3UKh2hTDxtnwSEgkuA8g&s=10',
    description:
      "Artificial grass wall featuring durable materials, elegant greenery and a beautiful finish for exterior spaces.",
    price: "₹1,350",
    unit: "per sq ft",
    category: "vertical-garden",
  },
  {
    id: 8,
    name: "Residence Vertical Garden",
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/6/521589482/AR/VM/HW/11989937/vertical-gardening-services-500x500.jpg',
    description:
      "Natural outdoor vertical garden with lush plants, premium planters and professional installation.",
    price: "₹350",
    unit: "per sq ft",
    category: "vertical-garden",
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
<Link
  to={
    product.category === "misting"
      ? "/misting-system"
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