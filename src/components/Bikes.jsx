import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BikePage = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.from(".bike", {
        y: 100,
        opacity: 0,
        scale: 0.8,
        stagger: 0.3,
        duration: 1.5,
        ease: "power4.out",
      });

      // Scroll animations
      gsap.to(".bike-1", {
        x: -200,
        rotate: -15,
        scrollTrigger: {
          trigger: ".section-2",
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
        },
      });

      gsap.to(".bike-2", {
        y: -150,
        scale: 1.2,
        scrollTrigger: {
          trigger: ".section-2",
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
        },
      });

      gsap.to(".bike-3", {
        x: 200,
        rotate: 15,
        scrollTrigger: {
          trigger: ".section-2",
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="font-sans bg-black text-white">
      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden">
        <h1 className="text-5xl md:text-7xl font-bold z-10 mb-6">
          Ride the Future
        </h1>
        <p className="text-lg md:text-2xl z-10 mb-12 opacity-80">
          Experience speed, style, and power
        </p>
        <div className="relative flex justify-center items-center w-full max-w-4xl">
          <img src="/assets/toxy (1).webp" alt="bike" className="bike bike-1 absolute w-2/3 md:w-1/2" />
          <img src="/assets/toxy (2).webp" alt="bike" className="bike bike-2 absolute w-2/3 md:w-1/2" />
          <img src="/assets/toxy (3).webp" alt="bike" className="bike bike-3 absolute w-2/3 md:w-1/2" />
        </div>
      </section>

      {/* Section 2 */}
      <section className="section-2 h-screen flex flex-col justify-center items-center px-6 text-center bg-gradient-to-b from-black to-gray-900">
        <h2 className="text-4xl md:text-6xl font-semibold mb-6">Unmatched Design</h2>
        <p className="text-lg md:text-xl max-w-2xl">
          Our latest bike combines futuristic style with cutting-edge performance.
          Scroll to explore the details as the bike comes alive with every move.
        </p>
      </section>

      {/* Section 3 */}
      <section className="h-screen flex flex-col justify-center items-center px-6 bg-black text-center">
        <h2 className="text-4xl md:text-6xl font-semibold mb-6">Built for Speed</h2>
        <p className="text-lg md:text-xl max-w-2xl">
          Lightweight frame, powerful engine, and smooth aerodynamics ensure
          unmatched performance on every ride.
        </p>
      </section>
    </div>
  );
};

export default BikePage;
