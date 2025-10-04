// CTA.jsx
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CTA() {
  const btnRef = useRef(null);

  useEffect(() => {
    gsap.from(btnRef.current, {
      scale: 0,
      duration: 1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: btnRef.current,
        start: "top 85%",
      },
    });
  }, []);

  return (
    <section className="section cta">
      <button ref={btnRef} className="cta-btn">Book a Test Ride</button>
    </section>
  );
}
