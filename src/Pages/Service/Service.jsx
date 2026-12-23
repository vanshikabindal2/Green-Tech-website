import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Service.css";

import mistingsystem1 from '../../assets/mistingsystem1.jpeg'
import mistingsystem2 from '../../assets/mistingsystem2.webp'
import mistingsystem3 from '../../assets/mistingsystem3.jpg'
import mistingsystem4 from '../../assets/mistingsystem4.jpg'
import mistingsystem5 from '../../assets/mistingsystem5.jpg'
import mistingsystem6 from '../../assets/mistingsystem6.webp'
import mistingsystem7 from '../../assets/mistingsystem7.png'
import mistingsystem8 from '../../assets/mistingsystem8.jpeg'
import mistingsystem9 from '../../assets/mistingsystem9.jpeg'
import mistingsystem10 from '../../assets/mistingsystem10.jpeg'
import mistingsystem11 from '../../assets/mistingsystem11.jpeg'
import mistingsystem12 from '../../assets/mistingsystem12.webp'
import mistingsystem13 from '../../assets/mistingsystem13.jpg'
import mistingsystem14 from '../../assets/mistingsystem14.jpg'
import mistingsystem15 from '../../assets/mistingsystem15.jpeg'
import mistingsystem16 from '../../assets/mistingsystem16.jpg'
import mistingsystem17 from '../../assets/mistingsystem17.webp'
import mistingsystem18 from '../../assets/mistingsystem18.jpg'
import mistingsystem19 from '../../assets/mistingsystem19.webp'
import mistingsystem20 from '../../assets/mistingsystem20.jpg'

import verticalgarden1 from '../../assets/verticalgarden1.webp'
import verticalgarden2 from '../../assets/verticalgarden2.jpg'
import verticalgarden3 from '../../assets/verticalgarden3.jpg'
import verticalgarden4 from '../../assets/verticalgarden4.webp'
import verticalgarden5 from '../../assets/verticalgarden5.webp'
import verticalgarden6 from '../../assets/verticalgarden6.webp'
import verticalgarden7 from '../../assets/verticalgarden7.jpg'
import verticalgarden8 from '../../assets/verticalgarden8.jpg'
import verticalgarden9 from '../../assets/verticalgarden9.jpeg'
import verticalgarden10 from '../../assets/verticalgarden10.jpg'
import verticalgarden11 from '../../assets/verticalgarden11.jpg'
import verticalgarden12 from '../../assets/verticalgarden12.jpg'
import verticalgarden13 from '../../assets/verticalgarden13.jpg'
import verticalgarden14 from '../../assets/verticalgarden14.jpg'
import verticalgarden15 from '../../assets/verticalgarden15.webp'

import artificial1 from '../../assets/artifical-verticalgarden1.jpeg'
import artificial2 from '../../assets/artifical-verticalgarden2.jpeg'
import artificial3 from '../../assets/artifical-verticalgarden3.jpg'
import artificial4 from '../../assets/artifical-verticalgarden4.jpg'
import artificial6 from '../../assets/artifical-verticalgarden6.jpg'
import artificial7 from '../../assets/artifical-verticalgarden7.webp'
import artificial8 from '../../assets/artifical-verticalgarden8.webp'
import artificial10 from '../../assets/artifical-verticalgarden10.webp'
import artificial11 from '../../assets/artifical-verticalgarden11.jpg'
import artificial13 from '../../assets/artifical-verticalgarden13.webp'

import office6 from '../../assets/office6.jpeg'
import indoorwall from "../../assets/indoorwall.jpg";
import outdoorwall from "../../assets/outdoorwall.jpg";
import herowall from "../../assets/herowall.jpg";
import artificialgrass from "../../assets/artificialgrass.jpg";

const categories = [
  { id: "misting", icon: "💧", title: "Misting Systems", color: "cat-green" },
  { id: "fogging", icon: "☁️", title: "High Pressure Fogging", color: "cat-blue" },
  { id: "dust", icon: "🌬️", title: "Dust Suppression", color: "cat-purple" },
  { id: "cooling", icon: "❄️", title: "Mist Cooling", color: "cat-cyan" },
  { id: "outdoor", icon: "☀️", title: "Outdoor Cooling", color: "cat-orange" },
  { id: "vertical", icon: "🪴", title: "Natural Vertical Garden", color: "cat-pink" },
  { id: "artifical", icon: "🌿", title: "Artifical Vertical Garden", color: "cat-purple" },
];

// Saare products yahan hain. Price ya naam badalna ho to bas yahin badlein.
const services = [

  // Misting systems
  {
    id: 1,
    category: "misting",
    name: "Dust Surpression",
    image: mistingsystem1,
    price: "₹1,00,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "mint",
  },
  {
    id: 2,
    category: "misting",
    name: "Residence Misting System",
    image: mistingsystem2,
    price: "₹70,000",
    unit: "Starting price",
    pressure: "Medium Pressure",
    coverage: "500-1500 sq ft",
    color: "peach",
  },
  {
    id: 3,
    category: "misting",
    name: "Pergola Misting System",
    image: mistingsystem3,
    price: "₹50,000",
    unit: "Starting price",
    pressure: "Low Pressure",
    coverage: "Up to 500 sq ft",
    color: "blue",
  },
  {
    id: 4,
    category: "misting",
    name: "Residential Misting System",
    image: mistingsystem4,
    price: "₹1,00,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Large Industrial Areas",
    color: "purple",
  },
  {
    id: 5,
    category: "misting",
    name: "Resturaunt Misting System",
    image: mistingsystem5,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "yellow",
  },
  {
    id: 6,
    category: "misting",
    name: "Outdoor-Cooling Misting System",
    image: mistingsystem6,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "yellow",
  },
  {
    id: 7,
    category: "misting",
    name: "Commerical Dust Surpression",
    image: mistingsystem7,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "blue",
  },
  {
    id: 8,
    category: "misting",
    name: "Hotel Misting System",
    image: mistingsystem8,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "mint",
  },
  {
    id: 9,
    category: "misting",
    name: "Special Fog Effect",
    image: mistingsystem9,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "purple",
  },
  {
    id: 10,
    category: "misting",
    name: "Mist For Plant",
    image: mistingsystem10,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "peach",
  },
  {
    id: 11,
    category: "misting",
    name: "Cooling System",
    image: mistingsystem11,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "peach",
  },
  {
    id: 12,
    category: "misting",
    name: "Roof-cooling Misting System",
    image: mistingsystem12,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "mint",
  },
  {
    id: 13,
    category: "misting",
    name: "Fogging Plant System",
    image: mistingsystem13,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "yellow",
  },
  {
    id: 14,
    category: "misting",
    name: "Roof-cooling Misting System",
    image: mistingsystem14,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "purple",
  },
  {
    id: 15,
    category: "misting",
    name: "Farm House Fogging",
    image: mistingsystem15,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "blue",
  },
  {
    id: 16,
    category: "misting",
    name: "High Pressure Fogging System",
    image: mistingsystem16,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "mint",
  },
  {
    id: 17,
    category: "misting",
    name: "Residential-Misting System",
    image: mistingsystem17,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "peach",
  },
  {
    id: 18,
    category: "misting",
    name: "Indoor-Misting-System",
    image: mistingsystem19,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "blue",
  },
  {
    id: 19,
    category: "misting",
    name: "Fog Effect",
    image: mistingsystem20,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "purple",
  },

  // High pressure fogging
  {
    id: 20,
    category: "fogging",
    name: "80LPH High Pressure Fogging System",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUlFb2MZsU55YpJh4dCj3F5HkPiKs1Uhr_ZPF6QnXt0w&s',
    price: "₹2,00,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "Capacity: 80LPH | Material: SS",
    color: "mint",
  },
  {
    id: 21,
    category: "fogging",
    name: "10LPH High Pressure Fogging System",
    image: 'https://www.humifoggsystems.com/assets/image/detail/temperature-reduction.webp',
    price: "₹46,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "Capacity: 10 LPH | Material: SS",
    color: "blue",
  },
  {
    id: 22,
    category: "fogging",
    name: "5LPH High Pressure Fogging System",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6--olUi6D8qLRA_GxGEYzSny_1OpXShCbAaZo357gar2dVnV6LeQMuF4&s=10',
    price: "₹36,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "Capacity: 5 LPH | Material: SS",
    color: "peach",
  },
  {
    id: 23,
    category: "fogging",
    name: "55LPH High Pressure Fogging System",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgy6YaY8Jq1o3l80XDaD-X0dxc-JCn0-FMrKvFCNotyM9K_qai-EQiW7kh&s=10',
    price: "₹1,50,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "Capacity: 55LPH | Material: SS",
    color: "purple",
  },
  {
    id: 24,
    category: "fogging",
    name: "15LPH High Pressure Fogging System",
    image: 'https://cpimg.tistatic.com/11769569/b/4/Misting-System-for-Green-House..jpg',
    price: "₹55,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "Capacity: 15 LPH | Material: SS",
    color: "yellow",
  },

  // Dust suppression
  {
    id: 25,
    category: "dust",
    name: "8 HP Dust Suppression System",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_FZBZ52wYjUgn1kH5tUTP6e4VpvuriStbCskKqif4EA&s=10",
    price: "₹75,000",
    unit: "Piece",
    pressure: "Power: 8 HP",
    coverage: "Material: Mild Steel | Color: Gray",
    color: "yellow",
  },
  {
    id: 26,
    category: "dust",
    name: "6 HP Dust Suppression System",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIl8cKr9cCGH2jr-aEkC2s4vVBqJNWTyNY_-GbOmkPnPD-t348FqyLKjXw&s=10",
    price: "₹55,000",
    unit: "Piece",
    pressure: "Power: 6 HP",
    coverage: "Material: Mild Steel | Color: Gray",
    color: "mint",
  },
  {
    id: 27,
    category: "dust",
    name: "5 HP Dust Suppression System",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSbo4STHjIke9vc_2NxlBeC3L73TjoBnqcVXzILQWe9orvfY8GxWg7jK8&s=10",
    price: "₹45,000",
    unit: "Piece",
    pressure: "Power: 5 HP",
    coverage: "Material: Mild Steel | Color: Gray",
    color: "purple",
  },
  {
    id: 28,
    category: "dust",
    name: "4 HP Dust Suppression System",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWvyU-JfbIPgEdvq9w0HTW8WnjD4HTNPuMxoeWaW--UA&s",
    price: "₹30,000",
    unit: "Piece",
    pressure: "Power: 4 HP",
    coverage: "Material: Mild Steel | Color: Gray",
    color: "blue",
  },
  {
    id: 29,
    category: "dust",
    name: "10 HP Dust Suppression System",
    image: office6,
    price: "₹86,500",
    unit: "Piece",
    pressure: "Power: 10 HP",
    coverage: "Material: Stainless Steel | Color: Silver",
    color: "peach",
  },

  // Mist cooling
  {
    id: 30,
    category: "cooling",
    name: "Garden Mist Cooling System",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJc56uWe5G_he3BUyBJGVevG0hud-_HHn8o6Iq3DC4PA&s=10",
    price: "₹75,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "50-1500 sq",
    color: "mint",
  },
  {
    id: 31,
    category: "cooling",
    name: "Agricultural Mist Cooling System",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvZKM4rxIx-cNrgkfcwlKT-9qB3SRQiJ8AdhOwwWzUWg&s=10",
    price: "₹35,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "50-1500 sq",
    color: "blue",
  },
  {
    id: 32,
    category: "cooling",
    name: "Roof Mist Cooling System",
    image: mistingsystem18,
    price: "₹95,500",
    unit: "Piece",
     pressure: "High Pressure",
    coverage: "50-1500 sq",
    color: "peach",
  },

  // Outdoor cooling
  {
    id: 33,
    category: "outdoor",
    name: "Outdoor Water Mist System",
    image: 'https://5.imimg.com/data5/IOS/Default/2022/4/AE/BY/XK/3832366/product-jpeg-500x500.png',
    price: "₹1,25,000",
    unit: "Piece",
         pressure: "High Pressure",

    coverage: "50-1500 sq",
    color: "purple",
  },
  {
    id: 34,
    category: "outdoor",
    name: "Outdoor  Cooling System",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQBJ8Mjr2SslOJrdD-xLNqhLSDrS19gHDRU2kMjahDNPbT1tGlbDGDoiMd&s=10',
    price: "₹65,000",
    unit: "Piece",
        coverage: "50-1500 sq",
     pressure: "High Pressure",

    color: "peach",
  },
  {
    id: 35,
    category: "outdoor",
    name: "Terrace Cooling System",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKo1Ww-GaP5O4wGGY-1JcHC3ThLdho0ffN-dKJmQla9aC1vQHXB6tNetw&s=10',
    price: "₹55,000",
    unit: "Piece",
     pressure: "High Pressure",
    coverage: "50-1500 sq ft",
    color: "blue",
  },
  {
    id: 36,
    category: "outdoor",
    name: "Yard Mist Cooling System",
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt3T_fhJzuTzBeyh7G7j8CHRxumlClQYqqsZYX2EOGLG6-7GjvUN0uzhQ&s=10',
    price: "₹85,000",
    unit: "Piece",
      pressure: "High Pressure",
    coverage: "50-1500 sq ft",
    color: "mint",
  },

  // Natural vertical garden
  {
    id: 37,
    category: "vertical",
    name: "Outdoor Vertical Garden",
    image: verticalgarden1,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "mint",
  },
  {
    id: 38,
    category: "vertical",
    name: "Outdoor Vertical Garden",
    image: verticalgarden2,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "purple",
  },
  {
    id: 39,
    category: "vertical",
    name: "Bio-Felt-Outdoor-Wall-Garden",
    image: verticalgarden3,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "peach",
  },
  {
    id: 40,
    category: "vertical",
    name: "Outdoor Bio Wall Vertical Garden",
    image: verticalgarden4,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "blue",
  },
  {
    id: 41,
    category: "vertical",
    name: "Terrace Vertical Garden",
    image: verticalgarden5,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "yellow",
  },
  {
    id: 42,
    category: "vertical",
    name: "vertical Bio Wall garden",
    image: verticalgarden6,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "mint",
  },
  {
    id: 43,
    category: "vertical",
    name: "Green Wall",
    image: verticalgarden7,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "peach",
  },
  {
    id: 44,
    category: "vertical",
    name: "Designer Green Wall",
    image: verticalgarden8,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "yellow",
  },
  {
    id: 45,
    category: "vertical",
    name: "Natural-vertical-green-garden",
    image: verticalgarden9,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "blue",
  },
  {
    id: 46,
    category: "vertical",
    name: "Outdoor vertical Garden",
    image: verticalgarden10,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "mint",
  },
  {
    id: 47,
    category: "vertical",
    name: "Outdoor Bio Vertical Garden",
    image: verticalgarden11,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "blue",
  },
  {
    id: 48,
    category: "vertical",
    name: "Residence Vertical Garden",
    image: verticalgarden12,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "yellow",
  },
  {
    id: 49,
    category: "vertical",
    name: "Semi Indoor Vertical Garden",
    image: verticalgarden13,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "peach",
  },
  {
    id: 50,
    category: "vertical",
    name: "Vertical Garden",
    image: verticalgarden14,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "purple",
  },
  {
    id: 51,
    category: "vertical",
    name: "Live Wall",
    image: verticalgarden15,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
    color: "mint",
  },

  // Artificial vertical garden
  {
    id: 52,
    category: "artifical",
    name: "Premium Quality Artifical Vertical Garden",
    image: artificial1,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "Premium Mat",
    coverage: "1m × 1m",
    color: "mint",
  },
  {
    id: 53,
    category: "artifical",
    name: "Premium Quality Outdoor Vertical Garden",
    image: artificial2,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "UV Mat",
    coverage: "20m × 20m",
    color: "peach",
  },
  {
    id: 54,
    category: "artifical",
    name: "Semi Indoor Artifical Vertical Garden",
    image: artificial3,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "UV Mat",
    coverage: "20m × 20m",
    color: "purple",
  },
  {
    id: 55,
    category: "artifical",
    name: "Indoor Artifical Vertical Garden",
    image: artificial4,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "Indoor Mat",
    coverage: "20m × 20m",
    color: "yellow",
  },
  {
    id: 56,
    category: "artifical",
    name: "Outdoor Artifical Vertical Garden",
    image: artificial6,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "Extra Dence Mat",
    coverage: "20m × 20m",
    color: "mint",
  },
  {
    id: 57,
    category: "artifical",
    name: "Outdoor Artifical vertical garden",
    image: artificial7,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "UV Mat",
    coverage: "20m × 20m",
    color: "peach",
  },
  {
    id: 58,
    category: "artifical",
    name: "Artifical Garden Wall Mat",
    image: artificial8,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "Indoor Vertical Mat",
    coverage: "20m × 20m",
    color: "blue",
  },
  {
    id: 59,
    category: "artifical",
    name: "Artifical-Green-Wall",
    image: artificial10,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "Indoor Mat",
    coverage: "20m × 20m",
    color: "purple",
  },
  {
    id: 60,
    category: "artifical",
    name: "Artifical Hotel Green Wall",
    image: artificial11,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "Poted Bushes System",
    coverage: "520mm × 175mm",
    color: "mint",
  },
  {
    id: 61,
    category: "artifical",
    name: "Premium Vertical Garden",
    image: artificial13,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "UV Mat",
    coverage: "1m × 1m",
    color: "peach",
  },
];

// Card ki ek detail line. Value na ho to kuch nahi dikhta.
const Detail = ({ icon, label, value }) =>
  value ? (
    <div className="gt-detail-box">
      <span>{icon}</span>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
      </div>
    </div>
  ) : null;

const Service = () => {
  const [activeCategory, setActiveCategory] = useState("misting");

  // Jo category click hui hai, sirf uske products dikhao
  const selected = categories.find((c) => c.id === activeCategory);
  const filtered = services.filter((s) => s.category === activeCategory);

  return (
    <section className="gt-services">
      <div className="gt-service-hero">
        <div className="gt-hero-decoration gt-circle-one"></div>
        <div className="gt-hero-decoration gt-circle-two"></div>

        <span className="gt-service-label">
          <span className="gt-label-dot"></span>
          OUR SERVICES
        </span>
        <h1>
          Professional <span>Misting &</span>
          <br />
          Cooling Systems
        </h1>
        <p>
          Complete range of misting, fogging, cooling, and dust suppression
          solutions for residential and commercial applications.
        </p>

        <div className="gt-category-list">
          {categories.map((c) => (
            <button
              type="button"
              key={c.id}
              className={`gt-category-card ${c.color} ${activeCategory === c.id ? "active" : ""}`}
              onClick={() => setActiveCategory(c.id)}
            >
              <div className="gt-category-icon">{c.icon}</div>
              <h4>{c.title}</h4>
            </button>
          ))}
        </div>
      </div>

      <div className="gt-service-products">
        <div className="gt-products-heading">
          <div>
            <span className="gt-small-label">WHAT WE OFFER</span>
            <h2>{selected.title}</h2>
            <p>Explore our {selected.title.toLowerCase()} solutions.</p>
          </div>
        </div>

        <div className="gt-service-grid">
          {filtered.map((s, index) => (
            <div className={`gt-service-card ${s.color}`} key={s.id}>
              <div className="gt-service-image">
                {/* Card ki counting: har category mein 1 se shuru */}
                <span className="gt-card-number">{index + 1}</span>
                <img src={s.image} alt={s.name} />
              </div>

              <div className="gt-service-content">
                <h3>{s.name}</h3>

                <div className="gt-price-area">
                  <div>
                    <span className="gt-price-label">Starting From</span>
                    <h2>{s.price}</h2>
                    <span className="gt-price-unit">{s.unit}</span>
                  </div>
                  <div className="gt-price-icon">₹</div>
                </div>

                <div className="gt-service-details">
                  <Detail icon="⚙️" label="Specifications" value={s.pressure} />
                  <Detail icon="📐" label="Product Details" value={s.coverage} />
                </div>

                <Link to="/getquote" className="gt-quote-button">Get Quote ↗</Link>
              </div>
            </div>
          ))}
        </div>

        <div className="gt-service-bottom">
          <div>
            <span className="gt-bottom-icon">🌱</span>
            <div>
              <h3>Need a Custom Cooling Solution?</h3>
              <p>Let's find the perfect solution for your space.</p>
            </div>
          </div>
          <Link to="/contact" className="gt-contact-button">Contact Our Team →</Link>
        </div>
      </div>
    </section>
  );
};

export default Service;