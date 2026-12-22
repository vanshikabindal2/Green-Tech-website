
import React, { useState } from "react";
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
import mistingsystem21 from '../../assets/mistingsystem21.jpg'
import mistingsystem22 from '../../assets/mistingsystem22.jpg'

import verticalgarden1 from '../../assets/verticalgarden1.webp'
import verticalgarden2 from '../../assets/verticalgarden2.jpg'
import verticalgarden3 from '../../assets/verticalgarden3.jpg'
import verticalgarden4 from '../../assets/verticalgarden4.webp'
import verticalgarden5 from '../../assets/verticalgarden5.webp'
import verticalgarden6 from '../../assets/verticalgarden6.webp'
import verticalgarden7 from '../../assets/verticalgarden7.jpg'
import verticalgarden8 from '../../assets/verticalgarden8.jpg'
import verticalgarden9 from '../../assets/verticalgarden9.jpeg'
import verticalgarden10  from '../../assets/verticalgarden10.jpg'
import verticalgarden11 from '../../assets/verticalgarden11.jpg'
import verticalgarden12  from '../../assets/verticalgarden12.jpg'
import verticalgarden13  from '../../assets/verticalgarden13.jpg'
import verticalgarden14  from '../../assets/verticalgarden14.jpg'
import verticalgarden15  from '../../assets/verticalgarden15.webp'

import artifical_verticalgarden1 from '../../assets/artifical-verticalgarden1.jpeg'
import artifical_verticalgarden2 from '../../assets/artifical-verticalgarden2.jpeg'
import artifical_verticalgarden3 from '../../assets/artifical-verticalgarden3.jpg'
import artifical_verticalgarden4 from '../../assets/artifical-verticalgarden4.jpg'
import artifical_verticalgarden6 from '../../assets/artifical-verticalgarden6.jpg'
import artifical_verticalgarden7 from '../../assets/artifical-verticalgarden7.webp'
import artifical_verticalgarden8 from '../../assets/artifical-verticalgarden8.webp'
import artifical_verticalgarden9 from '../../assets/artifical-verticalgarden9.jpg'
import artifical_verticalgarden10 from '../../assets/artifical-verticalgarden10.webp'
import artifical_verticalgarden11 from '../../assets/artifical-verticalgarden11.jpg'
import artifical_verticalgarden12 from '../../assets/artifical-verticalgarden12.webp'
import artifical_verticalgarden13 from '../../assets/artifical-verticalgarden13.webp'
import artifical_verticalgarden14 from '../../assets/artifical-verticalgarden14.jpg'


import indoorwall from "../../assets/indoorwall.jpg";
import outdoorwall from "../../assets/outdoorwall.jpg";
import herowall from "../../assets/herowall.jpg";
import artificialgrass from "../../assets/artificialgrass.jpg";
import { Link } from "react-router-dom";
const categories = [
  { id: "misting", icon: "💧", title: "Misting Systems", color: "cat-green" },
  { id: "fogging", icon: "☁️", title: "High Pressure Fogging", color: "cat-blue" },
  { id: "dust", icon: "🌬️", title: "Dust Suppression", color: "cat-purple" },
  { id: "cooling", icon: "❄️", title: "Mist Cooling", color: "cat-cyan" },
  { id: "outdoor", icon: "☀️", title: "Outdoor Cooling", color: "cat-orange" },
  { id: "vertical", icon: "🪴", title: "Natural Vertical Garden", color: "cat-pink" },
{ id: "artifical", icon: "🌿", title: "Artifical Vertical Garden", color: "cat-purple" },
];

const services = [
  // MISTING SYSTEMS
  {
    id: 1,
    category: "misting",
    name: "blank",
    image: mistingsystem1,
    price: "₹1,00,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
  
    color: "mint",
    tag: "BEST SELLER",
  },
  {
    id: 2,
    category: "misting",
    name: "Home-depot Misting System",
    image: mistingsystem2,
    price: "₹70,000",
    unit: "Starting price",
    pressure: "Medium Pressure",
    coverage: "500-1500 sq ft",

    color: "peach",
    tag: "OUTDOOR",
  },
  {
    id: 3,
    category: "misting",
    name: "blank",
    image: mistingsystem3,
    price: "₹50,000",
    unit: "Starting price",
    pressure: "Low Pressure",
    coverage: "Up to 500 sq ft",
    
    color: "blue",
    tag: "ECO FRIENDLY",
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
    tag: "INDUSTRIAL",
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
    tag: "HOME SOLUTION",
  },

  // HIGH PRESSURE FOGGING
  {
    id: 6,
    category: "fogging",
    name: "80LPH High Pressure Fogging System",
    image: outdoorwall,
    price: "₹2,00,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "Capacity: 80LPH | Material: SS",
    icon: "💧",
    color: "mint",
    tag: "80 LPH",
  },
  {
    id: 7,
    category: "fogging",
    name: "10LPH High Pressure Fogging System",
    image: indoorwall,
    price: "₹46,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "Capacity: 10 LPH | Material: SS",
    icon: "💧",
    color: "blue",
    tag: "10 LPH",
  },
  {
    id: 8,
    category: "fogging",
    name: "5LPH High Pressure Fogging System",
    image: herowall,
    price: "₹36,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "Capacity: 5 LPH | Material: SS",
    icon: "💧",
    color: "peach",
    tag: "5 LPH",
  },
  {
    id: 9,
    category: "fogging",
    name: "55LPH High Pressure Fogging System",
    image: artificialgrass,
    price: "₹1,50,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "Capacity: 55LPH | Material: SS",
    icon: "💧",
    color: "purple",
    tag: "55 LPH",
  },
  {
    id: 10,
    category: "fogging",
    name: "15LPH High Pressure Fogging System",
    image: outdoorwall,
    price: "₹55,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "Capacity: 15 LPH | Material: SS",
    icon: "💧",
    color: "yellow",
    tag: "15 LPH",
  },

  // DUST SUPPRESSION
  {
    id: 11,
    category: "dust",
    name: "8 HP Dust Suppression System",
    image: outdoorwall,
    price: "₹75,000",
    unit: "Piece",
    pressure: "Power: 8 HP",
    coverage: "Material: Mild Steel | Color: Gray",
    
    color: "yellow",
    tag: "8 HP",
  },
  {
    id: 12,
    category: "dust",
    name: "6 HP Dust Suppression System",
    image: indoorwall,
    price: "₹55,000",
    unit: "Piece",
    pressure: "Power: 6 HP",
    coverage: "Material: Mild Steel | Color: Gray",
   
    color: "mint",
    tag: "6 HP",
  },
  {
    id: 13,
    category: "dust",
    name: "5 HP Dust Suppression System",
    image: herowall,
    price: "₹45,000",
    unit: "Piece",
    pressure: "Power: 5 HP",
    coverage: "Material: Mild Steel | Color: Gray",
    icon: "🌬️",
    color: "purple",
    tag: "5 HP",
  },
  {
    id: 14,
    category: "dust",
    name: "4 HP Dust Suppression System",
    image: artificialgrass,
    price: "₹30,000",
    unit: "Piece",
    pressure: "Power: 4 HP",
    coverage: "Material: Mild Steel | Color: Gray",
    
    color: "blue",
    tag: "4 HP",
  },
  {
    id: 15,
    category: "dust",
    name: "10 HP Dust Suppression System",
    image: outdoorwall,
    price: "₹86,500",
    unit: "Piece",
    pressure: "Power: 10 HP",
    coverage: "Material: Stainless Steel | Color: Silver",

    color: "peach",
    tag: "10 HP",
  },
// Mist Cooling
{
    id: 16,
    category: "cooling",
    name: "Indoor Mist Cooling System",
    image: outdoorwall,
    price: "₹75,000",
    unit: "Piece",
    pressure: "High Pressure",
    coverage: "50-1500 sq",
    
    color: "yellow",
    tag: "8 HP",
  },
  {
    id: 17,
    category: "cooling",
    name: "Garden Mist Cooling System",
    image: indoorwall,
    price: "₹75,000",
    unit: "Piece",
     pressure: "High Pressure",
    coverage: "50-1500 sq",
    color: "mint",
    tag: "6 HP",
  },
  {
    id: 18,
    category: "cooling",
    name: "Yard Mist Cooling System",
    image: herowall,
    price: "₹85,000",
    unit: "Piece",
      pressure: "High Pressure",
    coverage: "50-1500 sq",
    color: "purple",
    tag: "5 HP",
  },
  {
    id: 19,
    category: "cooling",
    name: "Agricultural Mist Cooling System",
    image: artificialgrass,
    price: "₹35,000",
    unit: "Piece",
     pressure: "High Pressure",
    coverage: "50-1500 sq",
   
    color: "blue",
    tag: "4 HP",
  },
  {
    id: 20,
    category: "cooling",
    name: "Roof Mist Cooling System",
    image: outdoorwall,
    price: "₹95,500",
    unit: "Piece",
   method:'Misting',

    color: "peach",
    tag: "10 HP",
  },

  // Outdoor Cooling
    {
    id: 21,
    category: "outdoor",
    name: "Outdoor Water Mist System",
    image: indoorwall,
    price: "₹1,25,000",
    unit: "Piece",
    coverage: "50-1500 sq",
    color: "purple",
    tag: "6 HP",
  },
  {
    id: 22,
    category: "outdoor",
    name: "Outdoor Patio Cooling System",
    image: herowall,
    price: "₹65,000",
    unit: "Piece",
    color: "peach",
    tag: "5 HP",
  },
  {
    id: 23,
    category: "outdoor",
    name: "Terrace Cooling System",
    image: indoorwall,
    price: "₹55,000",
    unit: "Piece",
    coverage: "50-1500 sq ft",
    color: "blue",
    tag: "6 HP",
  },
  {
    id: 24,
    category: "outdoor",
    name: "Yard Mist Cooling System",
    image: herowall,
    price: "₹85,000",
    unit: "Piece",
    
    color: "mint",
    tag: "5 HP",
  },
  //misting system
  {
    id: 25,
    category: "misting",
    name: "Outdoor-Cooling Misting System",
    image: mistingsystem6,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "yellow",
    tag: "HOME SOLUTION",
  },
  {
    id: 26,
    category: "misting",
    name: "blank",
    image: mistingsystem7,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "blue",
    tag: "HOME SOLUTION",
  },

 {
    id: 27,
    category: "misting",
    name: "blank",
    image: mistingsystem8,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  },
   {
    id: 28,
    category: "misting",
    name: "blank",
    image: mistingsystem9,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "purple",
    tag: "HOME SOLUTION",
  },

{
    id: 29,
    category: "misting",
    name: "blank",
    image: mistingsystem10,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "peach",
    tag: "HOME SOLUTION",
  },

{
    id: 30,
    category: "misting",
    name: "blank",
    image: mistingsystem11,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "peach",
    tag: "HOME SOLUTION",
  },
{
    id: 31,
    category: "misting",
    name: "Roof-cooling Misting System",
    image: mistingsystem12,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  },

  {
    id: 32,
    category: "misting",
    name: "fogging Misting System",
    image: mistingsystem13,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "yellow",
    tag: "HOME SOLUTION",
  },
  {
    id: 33,
    category: "misting",
    name: "blank",
    image: mistingsystem14,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "purple",
    tag: "HOME SOLUTION",
  },
  {
    id: 34,
    category: "misting",
    name: "blank",
    image: mistingsystem15,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "blue",
    tag: "HOME SOLUTION",
  },
    {
    id: 35,
    category: "misting",
    name: "High Pressure Fogging System",
    image: mistingsystem16,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  },
    {
    id: 36,
    category: "misting",
    name: "Residential-Misting System",
    image: mistingsystem17,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "peach",
    tag: "HOME SOLUTION",
  },
    {
    id: 37,
    category: "misting",
    name: "blank",
    image: mistingsystem18,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "yellow",
    tag: "HOME SOLUTION",
  },
    {
    id: 38,
    category: "misting",
    name: "Indoor-Misting-System",
    image: mistingsystem19,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "blue",
    tag: "HOME SOLUTION",
  },
 {
    id: 39,
    category: "misting",
    name: "blank",
    image: mistingsystem20,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "purple",
    tag: "HOME SOLUTION",
  },
   {
    id: 40,
    category: "misting",
    name: "blank",
    image: mistingsystem21,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "peach",
    tag: "HOME SOLUTION",
  },

   {
    id: 41,
    category: "misting",
    name: "blank",
    image: mistingsystem22,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  },
// vertical garden
 {
    id: 1,
    category: "vertical",
    name: "Outdoor-wall-vertical-garden",
    image: verticalgarden1,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  },

   {
    id: 2,
    category: "vertical",
    name: "blank",
    image: verticalgarden2,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "purple",
    tag: "HOME SOLUTION",
  },

   {
    id: 3,
    category: "vertical",
    name: "bio-felt-outdoor-wall-garden",
    image: verticalgarden3,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "peach",
    tag: "HOME SOLUTION",
  },

   {
    id: 4,
    category: "vertical",
    name: "green-wall-pannel",
    image: verticalgarden4,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "blue",
    tag: "HOME SOLUTION",
  },

   {
    id: 5,
    category: "vertical",
    name: "green-wall-for-garden",
    image: verticalgarden5,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "yellow",
    tag: "HOME SOLUTION",
  },

   {
    id: 6,
    category: "vertical",
    name: "vertical-designer-outdoor-wall-garden",
    image: verticalgarden6,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  },
 {
    id: 7,
    category: "vertical",
    name: "blank",
    image: verticalgarden7,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "peach",
    tag: "HOME SOLUTION",
  },
   {
    id: 8,
    category: "vertical",
    name: "blank",
    image: verticalgarden8,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "yellow",
    tag: "HOME SOLUTION",
  }, 
  {
    id: 9,
    category: "vertical",
    name: "Natural-vertical-green-garden",
    image: verticalgarden9,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "blue",
    tag: "HOME SOLUTION",
  }, 
  {
    id: 10,
    category: "vertical",
    name: "Urban-plants-vertical-garden",
    image: verticalgarden10,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  }, 
  {
    id: 11,
    category: "vertical",
    name: "blank",
    image: verticalgarden11,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "blue",
    tag: "HOME SOLUTION",
  },
  {
    id: 12,
    category: "vertical",
    name: "blank",
    image: verticalgarden12,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "yellow",
    tag: "HOME SOLUTION",
  },  
  {
    id: 13,
    category: "vertical",
    name: "blank",
    image: verticalgarden13,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "peach",
    tag: "HOME SOLUTION",
  },
 {
    id: 14,
    category: "vertical",
    name: "Natural-Outdoor-Vertical-Garden",
    image: verticalgarden14,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "purple",
    tag: "HOME SOLUTION",
  },
 {
    id: 15,
    category: "vertical",
    name: "vertical-indoor-wall-garden",
    image: verticalgarden15,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  },


// artifical vertical garden
 {
    id: 1,
    category: "artifical",
    name: "blank",
    image: artifical_verticalgarden1,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  },
{
    id: 2,
    category: "artifical",
    name: "blank",
    image: artifical_verticalgarden2,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "peach",
    tag: "HOME SOLUTION",
  },
  {
    id: 3,
    category: "artifical",
    name: "blank",
    image: artifical_verticalgarden3,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "purple",
    tag: "HOME SOLUTION",
  },
  {
    id: 4,
    category: "artifical",
    name: "blank",
    image: artifical_verticalgarden4,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "yellow",
    tag: "HOME SOLUTION",
  },
 
  {
    id: 6,
    category: "artifical",
    name: "blank",
    image: artifical_verticalgarden6,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  },
  {
    id: 7,
    category: "artifical",
    name: "pe-artifical-garden-wall",
    image: artifical_verticalgarden7,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "peach",
    tag: "HOME SOLUTION",
  },
  {
    id: 8,
    category: "artifical",
    name: "muhil-artifical-garden-wall-mat",
    image: artifical_verticalgarden8,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "blue",
    tag: "HOME SOLUTION",
  },
  {
    id: 9,
    category: "artifical",
    name: "Artifical-Vertical-Bio-Wall",
    image: artifical_verticalgarden9,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "yellow",
    tag: "HOME SOLUTION",
  },
  {
    id: 10,
    category: "artifical",
    name: "Artifical-Green-Wall",
    image: artifical_verticalgarden10,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "purple",
    tag: "HOME SOLUTION",
  },
  {
    id: 11,
    category: "artifical",
    name: "blank",
    image: artifical_verticalgarden11,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "mint",
    tag: "HOME SOLUTION",
  },
  {
    id: 12,
    category: "artifical",
    name: "Artifical-Wall-Grass",
    image: artifical_verticalgarden12,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "blue",
    tag: "HOME SOLUTION",
  },
  {
    id: 13,
    category: "artifical",
    name: "blank",
    image: artifical_verticalgarden13,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "peach",
    tag: "HOME SOLUTION",
  },
  {
    id: 14,
    category: "artifical",
    name: "blank",
    image: artifical_verticalgarden14,
    price: "₹80,000",
    unit: "Starting price",
    pressure: "High Pressure",
    coverage: "Up to 500 sq ft",
   
    color: "yellow",
    tag: "HOME SOLUTION",
  },

];

const Service = () => {
  const [activeCategory, setActiveCategory] = useState("misting");

  const selectedCategory = categories.find(
    (category) => category.id === activeCategory
  );

  const filteredServices = services.filter(
    (service) => service.category === activeCategory
  );

 

  return (
    <section className="gt-services">

      {/* HERO SECTION */}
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
          Complete range of misting, fogging, cooling, and dust
          suppression solutions for residential and commercial
          applications.
        </p>

        {/* CLICKABLE CATEGORIES */}
        <div className="gt-category-list">
          {categories.map((category) => (
            <button
              type="button"
              key={category.id}
              className={`gt-category-card ${category.color} ${
                activeCategory === category.id ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              <div className="gt-category-icon">
                {category.icon}
              </div>

              <h4>{category.title}</h4>
            </button>
          ))}
        </div>

      </div>

      {/* FILTERED PRODUCTS */}
      <div className="gt-service-products">

        <div className="gt-products-heading">
          <div>
            <span className="gt-small-label">WHAT WE OFFER</span>

            <h2>{selectedCategory.title}</h2>

            <p>
              Explore our {selectedCategory.title.toLowerCase()} solutions.
            </p>
          </div>

          {/* <div className="gt-product-count">
            <span>{String(filteredServices.length).padStart(2, "0")}</span>
            <small>Available Solutions</small>
          </div> */}
        </div>

        <div className="gt-service-grid">

          {filteredServices.length > 0 ? (
            filteredServices.map((service) => (
              <div
                className={`gt-service-card ${service.color}`}
                key={service.id}
              >

                <div className="gt-service-image">
                  <img src={service.image} alt={service.name} />

                

                  {/* <div className="gt-image-icon">
                    {service.icon}
                  </div> */}
                </div>

                <div className="gt-service-content">

                  <h3>{service.name}</h3>

                  <div className="gt-price-area">
                    <div>
                      <span className="gt-price-label">
                        Starting From
                      </span>

                      <h2>{service.price}</h2>

                      <span className="gt-price-unit">
                        {service.unit}
                      </span>
                    </div>

                    <div className="gt-price-icon">₹</div>
                  </div>

                  <div className="gt-service-details">

                    <div className="gt-detail-box">
                      <span>⚙️</span>
                      <div>
                        <small>Specifications</small>
                        <strong>{service.pressure}</strong>
                      </div>
                    </div>

                    <div className="gt-detail-box">
                      <span>📐</span>
                      <div>
                        <small>Product Details</small>
                        <strong>{service.coverage}</strong>
                      </div>
                    </div>

                  </div>
{/* <Link to='/getquote'>
                  <button
                    className="gt-quote-button"
                  
                  >
                    Get Quote
                    <span>↗</span>
                  </button>
</Link> */}
<Link to="/getquote" className="gt-quote-link">
  <button type="button" className="gt-quote-button">
    Get Quote
    <span>↗</span>
  </button>
</Link>
                </div>
              </div>
            ))
          ) : (
            <div className="gt-no-products">
              <h3>Products Coming Soon!</h3>
              <p>
                Products for {selectedCategory.title} will be available soon.
                Please contact our team for more information.
              </p>
            </div>
          )}

        </div>

        {/* BOTTOM CTA */}
        <div className="gt-service-bottom">
          <div>
            <span className="gt-bottom-icon">🌱</span>

            <div>
              <h3>Need a Custom Cooling Solution?</h3>
              <p>
                Let's find the perfect solution for your space.
              </p>
            </div>
          </div>
<Link to='/contact'  >
          <button
            type="button"
         
          >
            Contact Our Team <span>→</span>
          </button>
          </Link>
        </div>

      </div>

    </section>
  );
};

export default Service;








