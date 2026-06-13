import { memo } from "react";
import { OrbitingCircles } from "./OrbitingCircle";

export function FrameWorks() {
    const skills = ["github","cplusplus","css3","java","threejs","git","html5","javascript","react","visualstudiocode","tailwindcss","sql","nodejs","docker","aws"];
    const reversedSkills = [...skills].reverse();
  return (
    <div className="relative flex h-[15rem] w-full flex-col items-center justify-center ">
      <OrbitingCircles iconSize={40}>
        {skills.map((skill, index) => (
            <Icon key={index} src={`assets/logos/${skill}.svg`} />
        ))}
      </OrbitingCircles>
      <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
        {reversedSkills.map((skill, index) => (
            <Icon key={index} src={`assets/logos/${skill}.svg`} />
        ))}
      </OrbitingCircles>
    </div>
  );
}

const Icon = ({src}) => (
    <img src={src} loading="lazy" decoding="async" className="duration-200 rounded-sm hover:scale-110 "/>
);

export default memo(FrameWorks);
