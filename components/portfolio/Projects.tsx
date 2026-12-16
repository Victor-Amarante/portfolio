import Demo from "./Demo";
export default function Projects() {
  return (
    <section id="work" className="ink">
      <div id="projects" className="wrap section">
        <div className="label">Projects &amp; research</div>
        <h2>
          Selected <em>work.</em>
        </h2>
        <div className="projects">
          <details id="work-card-services" open>
            <summary>
              <span className="domain">Banking</span>
              <h3>Card services assistant</h3>
              <span className="plus"></span>
            </summary>
            <div className="case">
              <div className="mark">
                AppBB<small>Getronics · Banco do Brasil</small>
              </div>
              <div>
                <p>
                  One customer request can cross several banking services. I
                  designed the architecture for an orchestrator and specialist
                  agents that run as independent microservices, integrating with
                  bank systems through REST, MCP and A2A.
                </p>
                <p>
                  I use distributed tracing to find where a request slows down
                  or fails. That lets the team weigh the cost of an extra model
                  call against the quality of the response.
                </p>
                <a
                  href="https://www.bb.com.br/site/"
                  target="_blank"
                  rel="noopener"
                >
                  Banco do Brasil
                </a>
              </div>
            </div>
          </details>
          <details id="work-amigo-flow">
            <summary>
              <span className="domain">Healthcare</span>
              <h3>Amigo Flow</h3>
              <span className="plus"></span>
            </summary>
            <div className="case">
              <div className="mark">
                7.5×<small>Automated scheduling</small>
              </div>
              <div>
                <p>
                  Patients can schedule and confirm appointments through a
                  conversation. I led the AI engineering work, redesigning how
                  specialist agents retrieve information and coordinate each
                  step.
                </p>
                <p>
                  We versioned prompts, evaluated changes and traced live
                  interactions with LangSmith. Automated scheduling grew to 7.5
                  times its previous volume, and confirmations increased by over
                  200%.
                </p>
                <a
                  href="https://amigotech.com.br/produtos/amigo-flow"
                  target="_blank"
                  rel="noopener"
                >
                  See Amigo Flow
                </a>
                <Demo />
              </div>
            </div>
          </details>
          <details id="work-synthetic-personas">
            <summary>
              <span className="domain">Research</span>
              <h3>Synthetic personas in online surveys</h3>
              <span className="plus"></span>
            </summary>
            <div className="case">
              <div className="mark">
                4 rounds<small>CIn · UFPE · 2026</small>
              </div>
              <div>
                <p>
                  Can you spot an AI from a few short survey answers? I built{" "}
                  <i lang="pt-BR">Caça ao Respondente Sintético</i>, a browser
                  game where students write questions to trip up AI agents.
                  Students and agents take the same survey, then students judge
                  each anonymous set of answers as human or AI.
                </p>
                <p>
                  In the first round, polished writing gave the agents away. I
                  switched language models and gave each software developer
                  persona a distinct texting style. In the final round, five
                  players got 18 of 40 judgments right (45%). Random guessing
                  would average 50%.
                </p>
                <a
                  href="https://caca-respondente.onrender.com/"
                  hrefLang="pt-BR"
                  target="_blank"
                  rel="noopener"
                >
                  Play with a group (PT-BR)
                </a>
                <details className="demo study">
                  <summary>
                    Draft paper summary<span className="plus"></span>
                  </summary>
                  <cite lang="pt-BR">O Custo de Parecer Humano</cite>
                  <p>
                    I knew the prompts, so I also analyzed the last two rounds
                    without my votes. The other players were more likely to
                    flag a human as AI than to identify an actual agent.
                  </p>
                  <figure>
                    <figcaption>
                      Share of judgments marked “AI” by respondent type
                    </figcaption>
                    <div>
                      AI agents <span>4 of 22 (18%)</span>
                      <meter min="0" max="22" value="4" aria-hidden="true" />
                    </div>
                    <div>
                      Humans <span>9 of 20 (45%)</span>
                      <meter min="0" max="20" value="9" aria-hidden="true" />
                    </div>
                  </figure>
                  <p>
                    In this small classroom study, even a joke or a hesitant
                    reply made some players suspect AI. A survey researcher
                    using those same cues could discard genuine responses.
                  </p>
                </details>
              </div>
            </div>
          </details>
          <details id="work-zup-sdd">
            <summary>
              <span className="domain">Research</span>
              <h3>Zup SDD Agents</h3>
              <span className="plus"></span>
            </summary>
            <div className="case">
              <div className="mark">
                Zup Innovation<small>CIn · UFPE</small>
              </div>
              <div>
                <p>
                  How far can agents take a user story before a person needs to
                  step in? I designed a LangGraph workflow that turns a story
                  into a specification, a plan and a tested code change. People
                  can review the work at key decisions.
                </p>
                <p>
                  My research also explored how smaller models perform in
                  specialized roles under latency, cost and deployment
                  constraints.
                </p>
                <a
                  href="https://github.com/athospugliese/cin-zup-agents"
                  target="_blank"
                  rel="noopener"
                >
                  View repository
                </a>
              </div>
            </div>
          </details>
          <details id="work-retrieval">
            <summary>
              <span className="domain">Logistics</span>
              <h3>Enterprise search</h3>
              <span className="plus"></span>
            </summary>
            <div className="case">
              <div className="mark">
                GraphRAG<small>C.E.S.A.R</small>
              </div>
              <div>
                <p>
                  I built a pipeline that enriched transportation records and
                  connected them in Neo4j. A search could then follow
                  relationships between entities, even when the relevant records
                  used different wording.
                </p>
                <p>
                  I also built semantic search services using PostgreSQL and
                  pgvector, with containerized data pipelines on AWS and GCP.
                </p>
                <a
                  href="https://www.cesar.org.br/"
                  target="_blank"
                  rel="noopener"
                >
                  About C.E.S.A.R
                </a>
              </div>
            </div>
          </details>
          <details id="work-conecte">
            <summary>
              <span className="domain">Open source</span>
              <h3>Conecte.se</h3>
              <span className="plus"></span>
            </summary>
            <div className="case">
              <div className="mark">
                Recife<small>Public transit</small>
              </div>
              <div>
                <p>
                  When will my bus arrive? Conecte.se brings Recife’s live bus
                  locations and arrival estimates into WhatsApp. The assistant
                  uses geographic queries to find the right vehicles and stops.
                </p>
                <a
                  href="https://github.com/Victor-Amarante/conecte.se"
                  target="_blank"
                  rel="noopener"
                >
                  View repository
                </a>
              </div>
            </div>
          </details>
          <details id="work-insighttalk">
            <summary>
              <span className="domain">Open source</span>
              <h3>InsightTalk.AI</h3>
              <span className="plus"></span>
            </summary>
            <div className="case">
              <div className="mark">
                Voice<small>Data analysis</small>
              </div>
              <div>
                <p>
                  InsightTalk.AI lets people explore a dataset by asking
                  questions out loud. Whisper transcribes the question, an agent
                  routes the analysis and a speech service reads the result
                  back.
                </p>
                <a
                  href="https://github.com/Victor-Amarante/ai-agent-data-analysis"
                  target="_blank"
                  rel="noopener"
                >
                  View repository
                </a>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
