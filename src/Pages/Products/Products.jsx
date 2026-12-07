
// import React from "react";
// import "./Products.css";
// import { Link } from "react-router-dom";
// import outdoorwall from "../../assets/outdoorwall.jpg";
// import indoorwall from "../../assets/indoorwall.jpg";
// import pvcplanter from "../../assets/pvcplanter.jpg";
// import greenwall from "../../assets/greenwall.jpg";
// import biopanel from "../../assets/biopanel.jpg";
// import artificialgrass from "../../assets/artificialgrass.jpg";
// import terracegarden from "../../assets/terracegarden.jpg";
// import herowall from "../../assets/herowall.jpg";
// const products = [
//   {
//     id: 1,
//     name: "Vertical Outdoor Wall",
//     image: outdoorwall,
//     description: "Bio-felt outdoor wall with live plants, weather-resistant frame and drip irrigation system.",
//     price: "₹850",
//     unit: "per sq ft",
//   },
//   {
//     id: 2,
//     name: "Bio Wall Service",
//     image: greenwall,
//     description: "End-to-end bio wall design, installation and annual maintenance services.",
//     price: "₹1,200",
//     unit: "per sq ft",
//   },
//   {
//     id: 3,
//     name: "Vertical Indoor Wall Garden",
//     image: indoorwall,
//     description: "Premium indoor vertical garden with natural plants and integrated LED grow lights.",
//     price: "₹950",
//     unit: "per sq ft",
//   },
//   {
//     id: 4,
//     name: "PVC Planter Vertical Garden",
//     image: pvcplanter,
//     description: "Modular PVC pots on wire frame, lightweight, easy to install and maintain.",
//     price: "₹450",
//     unit: "per sq ft",
//   },
//   {
//     id: 5,
//     name: "Bio Wall Panel Set",
//     image: biopanel,
//     description: "Pre-planted modular bio panels. Plug-and-play installation, ready in hours.",
//     price: "₹1,400",
//     unit: "per panel (2x2 ft)",
//   },
//   {
//     id: 6,
//     name: "Artificial Grass Wall",
//     image: artificialgrass,
//     description: "Zero-maintenance UV-stable artificial grass walls with optional flower accents.",
//     price: "₹180",
//     unit: "per sq ft",
//   },
//   {
//     id: 7,
//     name: "Green Wall (Facade)",
//     image: herowall,
//     description: "Large-format exterior facade green walls with automated irrigation & drainage.",
//     price: "₹1,350",
//     unit: "per sq ft",
//   },
//   {
//     id: 8,
//     name: "Terrace Garden Service",
//     image: terracegarden,
//     description: "Turnkey terrace garden design — waterproofing, planters, plants and lighting.",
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
// <Link to ='/getquote'>
//               <button className="quote-btn" type="button">
//                 Get Quote
//               </button>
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

import outdoorwall from "../../assets/outdoorwall.jpg";
import indoorwall from "../../assets/indoorwall.jpg";
import pvcplanter from "../../assets/pvcplanter.jpg";
import greenwall from "../../assets/greenwall.jpg";
import biopanel from "../../assets/biopanel.jpg";
import artificialgrass from "../../assets/artificialgrass.jpg";
import terracegarden from "../../assets/terracegarden.jpg";
import herowall from "../../assets/herowall.jpg";

const products = [
  {
    id: 1,
    name: "Vertical Outdoor Wall",
    image: outdoorwall,
    description:
      "Bio-felt outdoor living green wall with lush plants, weather-resistant frame and automated drip irrigation system.",
    price: "₹850",
    unit: "per sq ft",
  },
  {
    id: 2,
    name: "Bio Wall Service",
    image: greenwall,
    description:
      "Complete bio wall design, professional installation, regular plant care and annual maintenance services for outdoor spaces.",
    price: "₹1,200",
    unit: "per sq ft",
  },
  {
    id: 3,
    name: "Vertical Indoor Wall Garden",
    image: indoorwall,
    description:
      "Premium indoor vertical garden featuring natural plants, integrated LED grow lights, and elegant modern design for interiors.",
    price: "₹950",
    unit: "per sq ft",
  },
  {
    id: 4,
    name: "PVC Planter Vertical Garden",
    image: pvcplanter,
    description:
      "Modular PVC pots mounted on durable wire frames, offering lightweight structure, easy installation, simple maintenance and flexible arrangements.",
    price: "₹450",
    unit: "per sq ft",
  },
  {
    id: 5,
    name: "Bio Wall Panel Set",
    image: biopanel,
    description:
      "Pre-planted modular bio panels offering quick plug-and-play installation, effortless setup, and beautiful green walls ready within hours.",
    price: "₹1,400",
    unit: "per panel (2x2 ft)",
  },
  {
    id: 6,
    name: "Artificial Grass Wall",
    image: artificialgrass,
    description:
      "Zero-maintenance artificial grass walls featuring UV-stable materials, optional decorative flower accents, and long-lasting greenery for modern spaces.",
    price: "₹180",
    unit: "per sq ft",
  },
  {
    id: 7,
    name: "Green Wall (Facade)",
    image: herowall,
    description:
      "Large-format exterior facade green walls featuring automated irrigation, efficient drainage, durable materials, and sustainable greenery solutions.",
    price: "₹1,350",
    unit: "per sq ft",
  },
  {
    id: 8,
    name: "Terrace Garden Service",
    image: terracegarden,
    description:
      "Complete turnkey terrace garden solutions including waterproofing, premium planters, lush plants, decorative lighting, and professional installation services.",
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
