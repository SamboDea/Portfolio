// import { useEffect, useRef } from "react";
// import "../../../src/assets/css/skill.css";

// export default function Skill({ skill }) {
//   const universeRef = useRef(null);
//   const itemsRef = useRef([]);

//   useEffect(() => {
//     const items = itemsRef.current;
//     const radius = 280; // orbit radius
//     let angleOffset = 0;

//     // initialize random spherical positions
//     const positions = items.map(() => ({
//       xAngle: Math.random() * 360,
//       yAngle: Math.random() * 360,
//       zOffset: radius + Math.random() * 100,
//     }));

//     const animate = () => {
//       angleOffset += 0.2; // control rotation speed
//       items.forEach((item, index) => {
//         const pos = positions[index];
//         const x =
//           Math.sin((pos.xAngle + angleOffset) * (Math.PI / 180)) * pos.zOffset;
//         const y =
//           Math.cos((pos.yAngle + angleOffset) * (Math.PI / 180)) * pos.zOffset;
//         const z =
//           Math.cos((pos.xAngle + angleOffset) * (Math.PI / 180)) * pos.zOffset;

//         item.style.transform = `translateX(${x}px) translateY(${y}px) translateZ(${z}px)`;
//       });
//       requestAnimationFrame(animate);
//     };

//     animate();
//   }, [skill]);

//   return (
//     <div className="skill-universe-overlay" ref={universeRef}>
//       {skill.map((item, index) => (
//         <div
//           className="skill-item"
//           key={index}
//           ref={(el) => (itemsRef.current[index] = el)}
//         >
//           <div className="img-skill">
//             <img
//               src={item.images}
//               alt={item.title}
//               loading="lazy"
//               draggable="false"
//             />
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

import { useEffect, useRef } from "react";

export default function Skill({ skill }) {
  const boxRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    let frameId;
    let angle = 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = () => {
      const radius = Math.min(boxRef.current.offsetWidth / 2 - 40, 200);

      skill.forEach((_, i) => {
        const el = itemsRef.current[i];
        // spread the icons evenly over a sphere
        const y = 1 - ((i + 0.5) / skill.length) * 2;
        const ring = Math.sqrt(1 - y * y);
        const theta = i * 2.4 + angle;
        const x = Math.cos(theta) * ring;
        const depth = (Math.sin(theta) * ring + 1) / 2; // 0 = back, 1 = front

        el.style.transform = `translate(-50%, -50%) translate(${x * radius}px, ${y * radius}px) scale(${0.6 + depth * 0.6})`;
        el.style.opacity = 0.35 + depth * 0.65;
        el.style.zIndex = Math.round(depth * 100);
      });

      if (!still) angle += 0.005;
      frameId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(frameId);
  }, [skill]);

  return (
    <div className="skill-sphere" ref={boxRef}>
      {skill.map((item, i) => (
        <img
          key={item.title}
          ref={(el) => (itemsRef.current[i] = el)}
          className="sphere-icon"
          src={item.images}
          alt={item.title}
          draggable="false"
        />
      ))}
    </div>
  );
}