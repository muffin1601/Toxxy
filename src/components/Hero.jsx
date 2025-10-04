import React, { useRef } from "react";
import "./Hero.css";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { ScrollControls, useScroll, Environment } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import bike1 from "/assets/main-bike-hero.webp";
import bike2 from "/assets/gallery-side-view.webp";
import bike3 from "/assets/gallery-front-view.webp";
import bike4 from "/assets/gallery-angled-view.webp";
import bike5 from "/assets/bike-closeup.webp";

const BikeImageMaterial = ({ texture }) => {
  return (
    <meshStandardMaterial
      map={texture}
      transparent
      roughness={0.6}
      metalness={0.2}
      emissive={new THREE.Color(0x222222)}
      emissiveIntensity={0.1}
    />
  );
};

const BikeImage = ({ url, index }) => {
  const texture = useLoader(THREE.TextureLoader, url);
  const aspect = texture.image.width / texture.image.height;
  const height = 3.5;
  const width = height * aspect;
  const meshRef = useRef();
  const scroll = useScroll();
  const imageSpacing = 4.5;

  useFrame(() => {
    const scrollOffset = scroll.offset;
    const scrollYPosition = scrollOffset * 15;
    let z = -index * imageSpacing + scrollYPosition;
    const proximity = Math.abs(z);
    const fadeFactor = 1.0 - Math.min(1.0, proximity / (imageSpacing * 2.5));
    meshRef.current.material.opacity = fadeFactor;
    meshRef.current.position.x = Math.sin(scrollOffset * Math.PI * 1.5) * 0.5;
    meshRef.current.position.z = z;
    meshRef.current.rotation.y = Math.sin(scrollOffset * Math.PI * 2) * 0.15;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -index * imageSpacing]}>
      <planeGeometry args={[width, height]} />
      <BikeImageMaterial texture={texture} />
    </mesh>
  );
};

const BikeParallax = ({ images }) => {
  return (
    <>
      {images.map((img, i) => (
        <BikeImage key={i} url={img} index={i} />
      ))}
    </>
  );
};

const Hero = () => {
  const bikeImages = [bike1, bike2, bike3, bike4, bike5];

  return (
    <div className="hero-container">
      <Canvas camera={{ position: [0, 0, 8], fov: 40 }}>
        <ambientLight intensity={0.4} color={0xffffff} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.5}
          color={0xffaacc}
        />
        <directionalLight
          position={[-5, 5, 5]}
          intensity={0.8}
          color={0xaaccff}
        />
        <Environment preset="night" background={false} blur={0.5} />
        <ScrollControls pages={bikeImages.length + 1} damping={4}>
          <BikeParallax images={bikeImages} />
        </ScrollControls>
      </Canvas>
      <div className="overlay intro">
        <motion.h1
          initial={{ opacity: 1, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.6, 0.01, -0.05, 0.9] }}
        >
          Meet <span className="highlight">Toxxy</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          A beast on two wheels – built for thrill, power, and freedom.
        </motion.p>
      </div>
      <div className="overlay outro">
        <motion.h2
          initial={{ opacity: 1, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px 0px 0px 0px", once: true }}
          transition={{ duration: 1 }}
        >
          Ride the Legend.
        </motion.h2>
        <motion.button whileHover={{ scale: 1.15, boxShadow: "0px 8px 20px rgba(229, 9, 20, 0.8)" }} className="cta-btn">
          TOXXY IS LOV3
        </motion.button>
      </div>
    </div>
  );
};

export default Hero;
