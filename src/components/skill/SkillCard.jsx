// import { skillCard } from "../../constatns/skill";

// export default function SkillCard() {
//   return (
//     <div className="skill-container mt-5">
//       {skillCard.map((item, index) => (
//         <div key={index} className="skill-card">
//           <div className="skill-content">
//             <img src={item.images} alt={item.title} />
//             <h3>{item.title}</h3>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

import { skillCard } from "../../constatns/skill";

export default function SkillCard() {
  return (
    <section className="mt-5">
      <h2 className="timeline-title mb-4">My Skills</h2>

      <div className="tech-grid">
        {skillCard.map((item, i) => (
          <div key={item.title} data-aos="fade-up" data-aos-delay={i * 80}>
            <div className="tech-card" style={{ "--i": i }}>
              <img src={item.images} alt="" />
              <span className="fw-semibold">{item.title}</span>
              <p className="tech-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
