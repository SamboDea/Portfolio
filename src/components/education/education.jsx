import { educationData } from "../../constatns/education";

export default function Education() {
    const khmerGrades = ["ថ្នាក់ទី​ ៧", "ថ្នាក់ទី ៨", "ថ្នាក់ទី ៩","ថ្នាក់ទី ១០", "ថ្នាក់ទី ១១ (វិទ្យាសាស្ត្រពិត)", "ថ្នាក់ទី ១២​ (វិទ្យាសាស្ត្រសង្គម)"];
    return (
        <section className="mt-5" data-aos="zoom-in">
            <h2 className="timeline-title mb-4">Education</h2>
            <div className="timeline row">
                {educationData.map((edu) => (
                    <div className="timeline-item" key={edu.institution + edu.startDate}>
                        <div className="timeline-dot"></div>

                        <div className="timeline-content">
                            <h3 className="">{edu.degree}</h3>
                            <h4>{edu.institution}</h4>
                            <span className="period">
                                {edu.startDate} – {edu.endDate}
                            </span>
                            {edu.years?.map((year) => (
                                <details className={`mt-3 ${khmerGrades.includes(year.name) ? "khmer" : ""}`} key={year.name}>
                                    <summary className="year-title">{year.name}</summary>

                                    {year.subjects && (
                                        <ul>
                                            {year.subjects.map((subject) => (
                                                <li key={subject}>{subject}</li>
                                            ))}
                                        </ul>
                                    )}

                                    {year.semesters?.map((sem) => (
                                        <div className="mt-2 ms-3" key={sem.name}>
                                            <h5 className="semester-title">
                                                {sem.name}
                                                {sem.major && `: ${sem.major}`}
                                            </h5>
                                            <ul>
                                                {sem.subjects.map((subject) => (
                                                    <li key={subject}>{subject}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </details>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}