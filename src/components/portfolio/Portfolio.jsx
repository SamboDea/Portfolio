import { Container } from "react-bootstrap";
import { portfolios } from "../../constatns/portfolio";

const Portfolio = () => {
  return (
    <Container>
      <h2 className="timeline-title mb-4">My Projects</h2>

      <div className="row g-4">
        {portfolios.map((item, i) => (
          <div
            className="col-12 col-md-6 col-lg-4"
            key={i}
            data-aos="fade-up"
            data-aos-delay={(i % 3) * 150}
          >
            <div className="project-card">
              <div className="project-image">
                <img src={item.image} alt={item.lang} />
                <div className="project-overlay">
                  <span>{item.lang}</span>
                </div>
              </div>

              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn"
                >
                  Live Demo →
                </a>
              ) : (
                <span className="project-btn disabled">No live demo</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default Portfolio;