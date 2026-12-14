import PhotoArchive from "./PhotoArchive";
import { asset } from "@/lib/asset";
export default function Speaking() {
  return (
    <section id="speaking" className="wrap section">
      <div className="label">Speaking &amp; community</div>
      <h2>
        Teaching what <em>I build.</em>
      </h2>
      <div className="teaching">
        <figure>
          <img
            width="1200"
            height="800"
            src={asset("assets/class.webp")}
            loading="lazy"
            alt="An illustration of Victor teaching a class overlooking Recife."
          />
          <figcaption>Recife, Pernambuco · Brazil</figcaption>
        </figure>
        <div>
          <p>
            I co-founded LIGIA, UFPE’s Academic AI League. As director of
            education, I developed courses in machine learning, language
            processing and computer vision for 30 to 40 active members.
          </p>
          <div className="sessions">
            <details>
              <summary>
                LLMs, end to end<span className="plus"></span>
              </summary>
              <p>
                In this guest lecture, we followed a sentence from tokens to
                attention, then looked at what happens when the input exceeds
                the model’s context window.
              </p>
            </details>
            <details>
              <summary>
                Fine-tuning in practice<span className="plus"></span>
              </summary>
              <p>
                A workshop on deciding when to adjust a prompt, improve
                retrieval or train a model on examples from the task.
              </p>
            </details>
            <details>
              <summary>
                From clustering to an API<span className="plus"></span>
              </summary>
              <p>
                In this hands-on lab, we put clustering theory next to a running
                FastAPI server and walked through how to expose a model to an
                application.
              </p>
            </details>
          </div>
          <PhotoArchive />
        </div>
      </div>
    </section>
  );
}
