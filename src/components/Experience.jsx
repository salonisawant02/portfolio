
function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <SectionHeading
        eyebrow="02 — PROFESSIONAL JOURNEY"
        title="Experience &"
        highlight="Growth."
      />

      <div className="timeline">

        {/* Khosla Profil */}
        <div className="timeline-item">
          <div className="timeline-marker" />
          <div className="timeline-date">Jan 2026 – Feb 2026</div>

          <div className="timeline-content">
            <span className="timeline-type">INTERNSHIP</span>
            <h3>Data Science Intern</h3>
            <p className="timeline-company">
              Khosla Profil Pvt. Ltd. · Palghar, India
            </p>

            <p>
              Collected, cleaned and maintained business and
              operational datasets using Microsoft Excel.
            </p>
            <p>
              Prepared structured datasets and reports to
              support business analysis and decision-making.
            </p>
            <p>
              Collaborated with cross-functional teams to
              improve manufacturing data accuracy and reporting.
            </p>
            <p>
              Maintained data accuracy while completing
              analytical and reporting tasks.
            </p>
          </div>
        </div>

        {/* Capgemini */}
        <div className="timeline-item">
          <div className="timeline-marker" />
          <div className="timeline-date">Oct 2026 – Dec 2026</div>

          <div className="timeline-content">
            <span className="timeline-type">PROFESSIONAL EXPERIENCE</span>
            <h3>Analyst | Band A4</h3>
            <p className="timeline-company">
              Capgemini Technology Services India Limited
              · Bangalore, India
            </p>

            <p>
              Completed structured technical training in
              Core Java and Java 8 concepts.
            </p>
            <p>
              Gained hands-on exposure to OOP, Collections
              Framework, Exception Handling, Lambda
              Expressions and Stream API.
            </p>
            <p>
              Completed technical assignments and coding
              exercises to strengthen programming and
              problem-solving skills.
            </p>
            <p>
              Developed foundational knowledge of backend
              development and database concepts.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
