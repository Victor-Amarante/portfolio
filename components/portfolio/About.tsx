import { asset } from "@/lib/asset";
export default function About() {
  return (
    <section id="about" className="wrap section">
      <div className="portrait">
        <img
          width="880"
          height="880"
          src={asset("assets/victor-portrait.webp")}
          alt="Victor Amarante"
          loading="lazy"
        />
        <svg viewBox="0 0 100 100" aria-hidden="true" id="stamp">
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="var(--paper)"
            stroke="currentColor"
          />
          <defs>
            <path
              id="round"
              d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
            />
          </defs>
          <text>
            <textPath href="#round" textLength="218">
              RECIFE · PERNAMBUCO · BRAZIL ·{" "}
            </textPath>
          </text>
          <path
            d="M27 54h46m-39 5h31m-26 5h18M35 50a15 15 0 0 1 30 0Z"
            fill="currentColor"
            stroke="currentColor"
          />
        </svg>
      </div>
      <div className="bio">
        <div className="label">About me</div>
        <h2>
          I came to software through <em>statistics.</em>
        </h2>
        <p>
          At UFPE in Recife, I studied statistics before switching to
          information systems. My first clients worked in healthcare. They
          needed to know what their data could tell them and how much confidence
          to put in the answer.
        </p>
        <p>
          That question still shapes my work. When an AI assistant gets
          something wrong, I want to follow the request from the first message
          to the last service call and see exactly where it went off course.
        </p>
        <details id="expertise" className="toolkit">
          <summary>
            Engineering toolkit<span className="plus"></span>
          </summary>
          <dl>
            <dt>Backend &amp; distributed systems</dt>
            <dd>
              Python, TypeScript, FastAPI, Django, Docker, Kubernetes, AWS, GCP
              and Azure
            </dd>
            <dt>Machine learning &amp; retrieval</dt>
            <dd>
              PyTorch, scikit-learn, LangGraph, PostgreSQL, pgvector and Neo4j
            </dd>
            <dt>Evaluation &amp; observability</dt>
            <dd>OpenTelemetry, LangSmith, MLflow and prompt evaluation</dd>
          </dl>
        </details>
      </div>
    </section>
  );
}
