
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Gallery.css";

import office1 from "../../assets/office1.jpeg";
import office2 from "../../assets/office2.jpeg";
import office3 from "../../assets/office3.jpeg";
import office4 from "../../assets/office4.jpeg";
import office5 from "../../assets/office5.jpeg";
import office6 from "../../assets/office6.jpeg";
import mistingsystem21 from '../../assets/mistingsystem21.jpg'
import mistingsystem22 from '../../assets/mistingsystem22.jpg'
import mistingsystem18 from '../../assets/mistingsystem18.jpg'

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  { id: 1, image: office1, title: "Vertical Outdoor Wall Garden" },
  { id: 2, image: office2, title: "Indoor Living Wall" },
  { id: 7, image:mistingsystem21, title: "Roof Misting System" },
  { id: 3, image: office3, title: "Vertical Indoor Wall Garden" },
  { id: 4, image: office4, title: "Modern Green Wall" },
    { id: 9, image:mistingsystem18, title: "Roof Fogging System" },

  { id: 5, image: office5, title: "Dust Suppression" },
  { id: 6, image: office6, title: "Control Dust, Breathe Clean Air" },
    { id: 8, image:mistingsystem22, title: "Roof Spray Cooling System" },

];

const TOTAL = projects.length;


const slides = [...projects, ...projects.slice(0, 3)];

const AUTOPLAY_SECONDS = 3.5;

const Word = ({ text, className = "" }) => (
  <span className={`hw-wrap ${className}`}>
    {text.split("").map((char, i) => (
      <span className="ch" key={i}>
        {char}
      </span>
    ))}
  </span>
);

const Gallery = () => {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);

  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(window.innerWidth);
  const [paused, setPaused] = useState(false);

  const indexRef = useRef(0);
  const pausedRef = useRef(false);
  const timerRef = useRef(null);
  const lastWidth = useRef(width);
  const isFirstRun = useRef(true);
  const isJump = useRef(false);

  indexRef.current = index;
  pausedRef.current = paused;

 
  const visible = width <= 600 ? 1 : width <= 900 ? 2 : 3;

  
  const activeDot = index % TOTAL;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const moveTo = (position, duration, onComplete) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cards = Array.from(slider.children);
    const gap = parseFloat(getComputedStyle(slider).gap) || 0;
    const step = cards[0].offsetWidth + gap;
    const center = position + Math.floor(visible / 2);

    gsap.to(slider, {
      x: -position * step,
      duration,
      ease: "power4.inOut",
      overwrite: true,
      onComplete,
    });

    cards.forEach((card, i) => {
      const distance = i - center;
      const isCenter = distance === 0;

      gsap.to(card, {
        scale: isCenter ? 1 : 0.86,
        rotationY:
          visible === 1 ? 0 : gsap.utils.clamp(-35, 35, distance * -22),
        opacity: isCenter ? 1 : Math.abs(distance) > 1 ? 0.35 : 0.6,
        z: isCenter ? 60 : 0,
        transformPerspective: 1200,
        duration,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    });
  };

  const goNext = () => {
    const current = indexRef.current;

    if (current >= TOTAL) {
      moveTo(0, 0);
      setIndex(1);
    } else {
      setIndex(current + 1);
    }
  };

  const goPrev = () => {
    const current = indexRef.current;

    if (current <= 0) {
      
      moveTo(TOTAL, 0);
      setIndex(TOTAL - 1);
    } else {
      setIndex(current - 1);
    }
  };

  // Slide change animation
  useGSAP(
    () => {
      const resized = lastWidth.current !== width;
      const instant =
        isFirstRun.current || isJump.current || resized || reduceMotion;

      lastWidth.current = width;
      isFirstRun.current = false;
      isJump.current = false;

      moveTo(index, instant ? 0 : 0.9, () => {
        
        if (index === TOTAL) {
          moveTo(0, 0);
          isJump.current = true;
          setIndex(0);
        }
      });

      if (instant) return;

      const card = sliderRef.current.children[index + Math.floor(visible / 2)];
      if (!card) return;

      gsap.fromTo(
        card.querySelector("img"),
        { scale: 1.25 },
        { scale: 1, duration: 1.4, ease: "power3.out" }
      );

      gsap.fromTo(
        card.querySelector(".title-inner"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.8, delay: 0.35, ease: "power3.out" }
      );
    },
    { dependencies: [index, width], scope: sectionRef }
  );

  // Scroll par heading aur cards ki entry
  useGSAP(
    () => {
      gsap.set(".project-arrow", { yPercent: -50 });

      if (reduceMotion) return;

      const section = sectionRef.current;
      const heading = section.querySelector(".projects-heading");
      const title = section.querySelector(".heading-title");

      gsap.from(".project-card", {
        scale: 0.6,
        opacity: 0,
        y: 80,
        rotationY: 40,
        stagger: { each: 0.12, from: "center" },
        duration: 1,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: ".projects-slider-window",
          start: "top 80%",
          once: true,
        },
      });

      gsap.fromTo(
        ".heading-title .ch",
        { color: "#c5d6c9", yPercent: 45, opacity: 0.35 },
        {
          color: (i, el) => (el.closest(".hl") ? "#16a34a" : "#111827"),
          yPercent: 0,
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: heading,
            start: "top 88%",
            end: "top 40%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".projects-heading p",
        { y: 24, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: heading,
            start: "top 65%",
            end: "top 35%",
            scrub: true,
          },
        }
      );

      // Tez scroll par heading thodi tirchhi hoti hai
      const setSkew = gsap.quickSetter(title, "skewX", "deg");
      const limit = gsap.utils.clamp(-6, 6);
      const proxy = { skew: 0 };

      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const skew = limit(self.getVelocity() / -400);
          if (Math.abs(skew) <= Math.abs(proxy.skew)) return;

          proxy.skew = skew;
          gsap.to(proxy, {
            skew: 0,
            duration: 0.8,
            ease: "power3.out",
            overwrite: true,
            onUpdate: () => setSkew(proxy.skew),
          });
        },
      });
    },
    { scope: sectionRef }
  );

  // Autoplay aur active dot ki progress bar
  useEffect(() => {
    const root = sectionRef.current;
    gsap.set(root.querySelectorAll(".dot-fill"), { scaleX: 0 });

    timerRef.current = gsap.fromTo(
      root.querySelector(".project-dot.active .dot-fill"),
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: AUTOPLAY_SECONDS,
        ease: "none",
        paused: pausedRef.current,
        onComplete: goNext,
      }
    );

    return () => timerRef.current.kill();
  }, [activeDot, width]);

  useEffect(() => {
    timerRef.current?.paused(paused);
  }, [paused]);

  // Mouse ke saath image tilt
  const tiltMove = (e) => {
    if (reduceMotion) return;

    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    gsap.to(card.querySelector(".project-image"), {
      rotationY: (px - 0.5) * 14,
      rotationX: (0.5 - py) * 14,
      transformPerspective: 900,
      duration: 0.4,
      ease: "power2.out",
    });

    gsap.to(card.querySelector(".glare"), {
      opacity: 0.55,
      background: `radial-gradient(circle at ${px * 100}% ${
        py * 100
      }%, rgba(255,255,255,.6), transparent 55%)`,
      duration: 0.2,
    });
  };

  const tiltLeave = (e) => {
    const card = e.currentTarget;

    gsap.to(card.querySelector(".project-image"), {
      rotationY: 0,
      rotationX: 0,
      duration: 0.7,
      ease: "elastic.out(1,0.5)",
    });

    gsap.to(card.querySelector(".glare"), { opacity: 0, duration: 0.3 });
  };

  // Arrow button mouse ki taraf khinchta hai
  const magnetMove = (e) => {
    if (reduceMotion) return;

    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();

    gsap.to(button, {
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.35,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.35,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const magnetLeave = (e) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1,0.4)",
    });
  };

  // Click par ripple effect
  const ripple = (e) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const dot = document.createElement("span");

    dot.className = "ripple";
    dot.style.left = `${e.clientX - rect.left}px`;
    dot.style.top = `${e.clientY - rect.top}px`;
    button.appendChild(dot);

    gsap.fromTo(
      dot,
      { scale: 0, opacity: 0.6 },
      { scale: 5, opacity: 0, duration: 0.7, onComplete: () => dot.remove() }
    );
  };

  return (
    <section className="projects-section" ref={sectionRef}>
      <div className="projects-container">
        <div className="projects-heading">
          <h1 className="heading-title" aria-label="Our Latest Projects">
            <Word text="Our" /> <Word text="Latest" className="hl" />{" "}
            <Word text="Projects" />
          </h1>
          <br />
          <p>
            Showcase of beautiful green walls we've created for homes and
            businesses.
          </p>
        </div>

        <div
          className="projects-slider-wrapper"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="projects-slider-window">
            <div className="projects-slider" ref={sliderRef}>
              {slides.map((project, i) => (
                <div
                  className="project-slide"
                  key={i}
                  aria-hidden={i >= TOTAL}
                  onMouseMove={tiltMove}
                  onMouseLeave={tiltLeave}
                >
                  <div className="project-card">
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.title}
                        draggable="false"
                      />
                      <span className="glare" />
                    </div>

                    <div className="project-info">
                      <div className="title-mask">
                        <h3 className="title-inner">{project.title}</h3>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="project-arrow project-prev"
            onClick={(e) => {
              ripple(e);
              goPrev();
            }}
            onMouseMove={magnetMove}
            onMouseLeave={magnetLeave}
            aria-label="Previous project"
          >
            &#10094;
          </button>

          <button
            className="project-arrow project-next"
            onClick={(e) => {
              ripple(e);
              goNext();
            }}
            onMouseMove={magnetMove}
            onMouseLeave={magnetLeave}
            aria-label="Next project"
          >
            &#10095;
          </button>
        </div>

        <div className="projects-dots">
          {projects.map((project, i) => (
            <button
              key={project.id}
              className={`project-dot ${activeDot === i ? "active" : ""}`}
              onClick={() => activeDot !== i && setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            >
              <span className="dot-fill" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;