import Profile from "../../assets/images/profile.jpg";
import { Container } from "react-bootstrap";
import SkillCard from "../skill/SkillCard";
import Experience from "../experience/Experience";
import Education from "../education/education";
import Skill from "../skill/Skill";
import { skill } from "../../constatns/skill";
const About = () => {
  return (
    <>
      <Container className="mt-1 text-white" data-aos="zoom-in">
        <div className="row align-items-center modern-about-section">
          <div className="col-12 col-lg-5 text-center mb-4 mb-lg-0">
            <div className="profile-image-modern">
              <img src={Profile} alt="Profile" />
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <h3 className="fw-bold text-white mb-3 name">
              Hello! I'm Dea Sambo
            </h3>
            <p className="lead mb-4 text-white">
              I’m an Information Technology student at the National Technical
              Training Institute (NTTI), currently in Year IV, Semester I,
              pursuing my Bachelor’s Degree in Information Technology.
            </p>

            <div className="modern-card p-1 mb-3 text-white">
              <h5 className="fw-semibold mb-2">My Journey</h5>
              <p className="mb-0 text-white">
                My journey in tech grew from simple curiosity into a passion for
                building clean, beautiful, and functional applications using
                modern web technologies.
              </p>
            </div>

            <div className="modern-card p-1">
              <h5 className="fw-semibold mb-2 text-white">What I Do</h5>
              <p className="mb-0 text-white">
                I build responsive, interactive interfaces using{" "}
                <strong>React.js</strong> and develop powerful backend systems
                with <strong>Laravel</strong>. Together, I create full-stack
                digital experiences with clean architecture and modern UI/UX
                design principles.
              </p>
            </div>
          </div>
        </div>
      </Container>
      <Skill skill={skill} />
      <Container>
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <Experience />
          </div>
          <div className="col-12 col-lg-6">
            <Education />
          </div>
        </div>
      </Container>
      <Container>
        <SkillCard />
      </Container>
    </>
  );
};

export default About;
