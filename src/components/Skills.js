import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { Decal, Float, OrbitControls, Preload, useTexture } from '@react-three/drei';
import colorSharp from "../assets/img/color-sharp.png";
import { KnightModel } from './models/KnightModel';

import html from "../assets/tech/html.png";
import css from "../assets/tech/css.png";
import javascript from "../assets/tech/javascript.png";
import java from "../assets/tech/java.png";
import android from "../assets/tech/android.png";
import python from "../assets/tech/Python.png";
import c from "../assets/tech/c++.png";
import reactjs from "../assets/tech/reactjs.png";
import springboot from "../assets/tech/springboot.png";
import nodejs from "../assets/tech/nodejs.png";
import shopify from "../assets/tech/shopify.png";
import php from "../assets/tech/php.png";
import threejs from "../assets/tech/threejs.svg";

const Ball = ({ imgUrl }) => {
  const texture = useTexture(imgUrl || '');
  
  if (!imgUrl || !texture) {
    return (
      <mesh scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#cccccc" />
      </mesh>
    );
  }

  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 0.05]} />
      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#fff8eb"
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1}
          map={texture}
          flatShading
        />
      </mesh>
    </Float>
  );
};

const MultiSkillCanvas = ({ technologies, activeIndex = 0 }) => {
  const currentTech = technologies[activeIndex] || technologies[0];
  
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{ 
        preserveDrawingBuffer: true,
        antialias: false,
        alpha: true,
        powerPreference: "high-performance"
      }}
      camera={{ position: [0, 0, 5], fov: 75 }}
      style={{ width: '100%', height: '100px' }}
    >
      <Suspense fallback={null}>
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={2}
        />
        <Ball imgUrl={currentTech.icon} />
        <Preload all />
      </Suspense>
    </Canvas>
  );
};

const SkillCard2D = ({ tech }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div 
      className="skill-2d-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        background: 'linear-gradient(145deg, #ffffff 0%, #f0f0f0 100%)',
        boxShadow: isHovered 
          ? '0 15px 35px rgba(0,0,0,0.2), inset 0 2px 10px rgba(255,255,255,0.8)' 
          : '0 8px 25px rgba(0,0,0,0.1), inset 0 1px 5px rgba(255,255,255,0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        margin: '0 auto',
        transform: isHovered 
          ? 'translateY(-10px) rotateX(15deg) scale(1.05)' 
          : 'translateY(0) rotateX(0deg) scale(1)',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        cursor: 'pointer',
        border: isHovered ? '2px solid rgb(250, 248, 245)' : '2px solid transparent',
      }}
    >
      
      <img 
        src={tech.icon} 
        alt={tech.name}
        style={{
          width: '70px',
          height: '70px',
          objectFit: 'contain',
          transition: 'filter 0.3s ease',
          zIndex: 2
        }}
      />
    </div>
  );
};

export const Skills = () => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 2,
    },
  };

  const technologies = useMemo(() => [
    { name: "Java", icon: java },
    { name: "Android", icon: android },
    { name: "Spring Boot", icon: springboot },
    { name: "React", icon: reactjs },
    { name: "Node.js", icon: nodejs },
    { name: "Python", icon: python },
    { name: "PHP", icon: php },
    { name: "C++", icon: c },
    { name: "Shopify", icon: shopify },
    { name: "Three.js", icon: threejs },
    { name: "HTML", icon: html },
    { name: "CSS", icon: css },
    { name: "JavaScript", icon: javascript },
  ].filter(tech => tech.icon), []);

  const [activeSkillIndex, setActiveSkillIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveSkillIndex(prev => (prev + 1) % technologies.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [technologies.length]);

  return (
    <section className="skill" id="skills" style={{ position: 'relative', padding: '60px 0' }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx text-center">
              <div className="skill-header mb-4">
                <h2>Skills</h2>
                <div className="knight-wrapper mb-3">
                  <div className="knight-container" style={{ height: '200px' }}>
                    <KnightModel />
                  </div>
                </div>
              </div>
              <p>
                Every skill is a strategic move on the board, carefully honed to build strong and winning solutions.
              </p>

              <div style={{ perspective: '1000px', paddingTop: '20px' }}>
                <Carousel
                  responsive={responsive}
                  infinite={true}
                  className="skill-slider"
                  autoPlay={true}
                  autoPlaySpeed={3000}
                  keyBoardControl={true}
                  containerClass="carousel-container"
                  itemClass="carousel-item-padding"
                >
                  {technologies.map((tech, index) => (
                    <div className="item" key={index} style={{ padding: '10px' }}>
                      <SkillCard2D tech={tech} />
                      <h3 style={{ 
                        marginTop: '20px', 
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#fff',
                        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                      }}>
                        {tech.name}
                      </h3>
                    </div>
                  ))}
                </Carousel>
              </div>
            </div>
          </div>
        </div>
      </div>
      <img
        className="background-image-left"
        src={colorSharp}
        alt="Background"
        style={{ position: 'absolute', left: 0, bottom: 0, zIndex: -1, maxWidth: '300px' }}
      />
    </section>
  );
};