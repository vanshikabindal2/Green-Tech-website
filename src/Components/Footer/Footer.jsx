import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FiArrowRight, FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import "./Footer.css";

import logo from "../../assets/logo.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const marqueeItems = [
  "Wall Design",
  "Installation",
  "Maintenance",
  "Bio Walls",
  "Terrace Gardens",
  "Artificial Grass",
  "Support",
];

// Loop bina gap ke chale, isliye list 4 baar repeat ki hai
const marqueeLoop = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

const quickLinks = [
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Services", href: "/service" },
  { label: "Contact", href: "/contact" },
];

const services = [
  { name: "Misting Systems", href: "/service" },
  { name: "High Pressure Fogging", href: "/service" },
  { name: "Dust Suppression", href: "/service" },
  { name: "Mist Cooling", href: "/service" },
  { name: "Outdoor Cooling", href: "/service" },
  { name: "Vertical Garden", href: "/service" },

];

const phones = [
  { label: "(+91)-9990154546", number: "+919990154546" },
  { label: "(+91)-9911303925", number: "+919911303925" },
];

const emails = [  "Kumar.greentechsolution@gmail.com",
  "Office.greentechsolution@gmail.com", ];

// Yahan apne asli social links daalein
const socials = [
  { name: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { name: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { name: "LinkedIn", href: "https://linkedin.com/company", icon: FaLinkedinIn },
];

const brandLetters = "GreenTech".split("");

// Vine ke patton ki position aur angle
const leaves = [
  { x: 150, y: 38, r: -35 },
  { x: 310, y: 82, r: 150 },
  { x: 470, y: 40, r: -30 },
  { x: 640, y: 62, r: 140 },
  { x: 800, y: 70, r: -40 },
  { x: 960, y: 36, r: 145 },
  { x: 1110, y: 72, r: -30 },
];

const Footer = () => {
  const footerRef = useRef(null);
  const ctaBtnRef = useRef(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle, sending, success

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Upar wali chalti patti, mouse laane par dheemi ho jaati hai
        const marquee = gsap.to(".marquee-track", {
          xPercent: -50,
          duration: 45,
          ease: "none",
          repeat: -1,
        });
        const strip = footerRef.current.querySelector(".marquee");
        const slowDown = () => gsap.to(marquee, { timeScale: 0.15, duration: 0.5 });
        const speedUp = () => gsap.to(marquee, { timeScale: 1, duration: 0.5 });
        strip.addEventListener("mouseenter", slowDown);
        strip.addEventListener("mouseleave", speedUp);

        // Pehle vine banti hai, phir patte nikalte hain
        gsap.set(".vine-path", { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap
          .timeline({ scrollTrigger: { trigger: ".vine", start: "top 90%", once: true } })
          .to(".vine-path", { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut" })
          .from(
            ".vine-leaf",
            { scale: 0, opacity: 0, duration: 0.6, stagger: 0.12, ease: "back.out(2.5)" },
            0.4
          );

        // Heading aur button
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: ".footer-cta", start: "top 80%", once: true },
          })
          .from(".cta-line", { yPercent: 110, duration: 0.9, stagger: 0.12 })
          .from(".cta-extra", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.4");

        // Footer ke columns
        gsap.from(".footer-col", {
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".footer-grid", start: "top 88%", once: true },
        });

        return () => {
          strip.removeEventListener("mouseenter", slowDown);
          strip.removeEventListener("mouseleave", speedUp);
        };
      });

      // Button mouse ki taraf khinchta hai (sirf mouse wale devices par)
      mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
        const btn = ctaBtnRef.current;

        const follow = (e) => {
          const box = btn.getBoundingClientRect();
          const x = (e.clientX - (box.left + box.width / 2)) * 0.35;
          const y = (e.clientY - (box.top + box.height / 2)) * 0.35;
          gsap.to(btn, { x, y, duration: 0.3, ease: "power2.out" });
        };
        const reset = () =>
          gsap.to(btn, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });

        btn.addEventListener("mousemove", follow);
        btn.addEventListener("mouseleave", reset);

        return () => {
          btn.removeEventListener("mousemove", follow);
          btn.removeEventListener("mouseleave", reset);
        };
      });
    },
    { scope: footerRef }
  );

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      gsap.fromTo(".nl-field", { x: -6 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
      return;
    }

    setError("");
    setStatus("sending");

    try {
      // TODO: yahan apni newsletter API lagayein. Abhi ye sirf demo delay hai.
      await new Promise((resolve) => setTimeout(resolve, 800));

      setStatus("success");
      setEmail("");
      requestAnimationFrame(() => {
        gsap.from(".nl-success", { y: 10, opacity: 0, duration: 0.5, ease: "power2.out" });
      });
    } catch {
      setStatus("idle");
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <footer className="footer" ref={footerRef}>
      {/* Upar wali chalti patti */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {marqueeLoop.map((item, i) => (
            <span key={i} className="marquee-item">
              {item}
              <i className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>

      <div className="footer-container">
        {/* Heading aur quote button */}
        <div className="footer-cta">
          <h2>
            <span className="cta-mask">
              <span className="cta-line">Ready to turn</span>
            </span>
            <span className="cta-mask">
              <span className="cta-line">your wall green?</span>
            </span>
          </h2>

          <div className="cta-side">
            <p className="cta-extra">
              Tell us about your space. We'll design, install and maintain it end to end.
            </p>
            <a href="#contact" className="cta-btn cta-extra" ref={ctaBtnRef}>
              Get a free quote <FiArrowUpRight />
            </a>
          </div>
        </div>

        {/* Bel wali divider line */}
        <svg className="vine" viewBox="0 0 1200 110" fill="none" aria-hidden="true">
          <path
            className="vine-path"
            pathLength="1"
            d="M0 58 C150 6 250 110 400 58 S650 6 800 58 S1050 110 1200 58"
          />
          {leaves.map((leaf, i) => (
            <path
              key={i}
              className="vine-leaf"
              d="M0 0 C8 -14 26 -14 32 0 C26 14 8 14 0 0 Z"
              transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.r})`}
            />
          ))}
        </svg>

        {/* Chaaron columns */}
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <img src={logo} alt="GreenTech Solution logo" className="footer-logo" />
            <p>Transforming spaces with premium green wall solutions since 2015.</p>

            {phones.map((phone) => (
              <a key={phone.number} className="big-phone" href={`tel:${phone.number}`}>
                {phone.label}
              </a>
            ))}
            {emails.map((address) => (
              <a key={address} className="mail-link" href={`mailto:${address}`}>
                {address}
              </a>
            ))}

            <div className="social-icons">
              {socials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className={`soc soc-${name.toLowerCase()}`}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-col" aria-label="Quick links">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="slide-link">
                    <span>{link.label}</span>
                    <span aria-hidden="true">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Our services">
            <h4>Services</h4>
            <ul>
              {services.map((service) => (
                <li key={service.name}>
                  <a href={service.href} className="social-link">
                    {service.name} <FiArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h4>Newsletter</h4>
            <p className="nl-text">Green wall ideas, straight to your inbox.</p>

            <form onSubmit={handleSubscribe} noValidate>
              <div className={`nl-field ${error ? "has-error" : ""}`}>
                <label htmlFor="nl-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="nl-email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  aria-invalid={!!error}
                  aria-describedby={error ? "nl-error" : undefined}
                />
                <button type="submit" aria-label="Subscribe" disabled={status === "sending"}>
                  <FiArrowRight />
                </button>
              </div>

              {error && (
                <p className="nl-error" id="nl-error" role="alert">
                  {error}
                </p>
              )}
              {status === "success" && (
                <p className="nl-success" role="status">
                  <FiCheckCircle aria-hidden="true" /> You're on the list!
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bada GreenTech aur uske neeche company ka poora naam */}
        <div className="wordmark" aria-hidden="true">
          <div className="wm-row">
            {brandLetters.map((letter, i) => (
              <span className="wm-char" key={i}>
                {/* har letter pichhle se thoda baad green hota hai */}
                <span style={{ animationDelay: `${i * 0.25}s` }}>{letter}</span>
              </span>
            ))}
          </div>
          <div className="wm-sub">Solution Pvt Ltd</div>
        </div>

        {/* Copyright aur legal links */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} GreenTech Solution Private Limited. All rights reserved.</p>

          <div className="footer-legal">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;