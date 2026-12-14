import CareerFigure from "./CareerFigure";
export default function Experience() {
  return (
    <section className="wrap section journey" id="experience">
      <div className="pinned">
        <div className="label">Experience</div>
        <h2>
          From data to
          <br />
          <em>distributed systems.</em>
        </h2>
        <CareerFigure />
      </div>
      <div className="roles">
        <article>
          <small>Jul 2021 – Jul 2023</small>
          <h3>Fisher Consultoria Estatística</h3>
          <b>Data Scientist</b>
          <p>
            I designed samples, tested hypotheses and explained the findings to
            healthcare teams across more than ten consulting projects.
          </p>
        </article>
        <article>
          <small>Nov 2022 – Jun 2024</small>
          <h3>Queiroz Cavalcanti</h3>
          <b>Machine Learning Engineer</b>
          <p>
            I delivered over 50 automation, analytics and ML initiatives in
            legal operations. One workflow saved the team up to 90 hours a
            month.
          </p>
        </article>
        <article>
          <small>Jul 2024 – Sep 2025</small>
          <h3>C.E.S.A.R</h3>
          <b>AI Engineer</b>
          <p>
            I built retrieval services for logistics teams, combining semantic
            search with a knowledge graph to connect records across data
            sources.
          </p>
        </article>
        <article>
          <small>Sep 2025 – May 2026</small>
          <h3>Amigo Tech</h3>
          <b>AI Engineer</b>
          <p>
            I led AI engineering for Amigo Flow, a platform supporting tens of
            thousands of patient appointments each month.
          </p>
        </article>
        <article>
          <small>May 2026 – Present</small>
          <h3>Getronics</h3>
          <b>Senior AI Engineer · Banco do Brasil</b>
          <p>
            I work with engineers and architects on a card services assistant
            designed for millions of users. My focus is how agents coordinate,
            how we protect customer data and how we trace failures across
            services.
          </p>
        </article>
      </div>
    </section>
  );
}
