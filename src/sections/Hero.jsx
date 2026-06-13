import { Canvas, useFrame } from "@react-three/fiber"
import HeroText from "../components/HeroText"
import ParallaxBackground from "../components/ParallaxBackground"
import { Astronaut } from "../components/Astronaut"
import { useMediaQuery } from "react-responsive"
import { easing } from 'maath';
import { Float } from "@react-three/drei"
import { Suspense } from "react"
import Loader from "../components/Loader"


const Hero = () => {
  const isMobile = useMediaQuery({maxWidth: 853});
  const canvasDpr = isMobile ? [1, 1.25] : [1, 1.5];
  return (
    <section className="flex items-start justify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space">
        <HeroText />
        <ParallaxBackground />
        <figure 
          className="absolute inset-0" 
          style={{pointerEvents: "none"}}>
            <Canvas camera={{ position: [0, 1, 3] }} dpr={canvasDpr} gl={{ antialias: false, powerPreference: "high-performance" }}>
              <Suspense fallback={<Loader />}>
              {isMobile ? (
                <Astronaut 
                  scale={0.23} 
                  position={[0, -1.5, 0]}
                />
              ) : (
                <Float>
              <Astronaut 
                />
                </Float>
              )}
              {!isMobile && <Rig />}
              </Suspense>
            </Canvas>
        </figure>
    </section>
  );
};

function Rig(){
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta
    );
  });
}

export default Hero
