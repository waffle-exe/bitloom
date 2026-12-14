import { project } from "./project";
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Menu,
  X,
  Copy,
  Check,
  ArrowUp,
  Sun,
  Moon,
} from "lucide-react";
import {Manual,install} from "./docs";
import Creatures from "./creatures";
import "./style.css";
const pdf = "/Bitloom-Paper.pdf";
const repo = "https://github.com/" + project.github;
const installTarget = project.pypiName;
const pypi = "https://pypi.org/project/" + installTarget + "/";
const clone = `git clone ${repo}.git
cd bitloom
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -e '.[studio]'`;
const metrics = [
  "Balanced accuracy",
  "Original accuracy",
  "Consistency",
  "WikiText perplexity",
  "C selections",
];
const final = [
  ["Mixed base", 47, 49, 9.25, 32.069, 71.5625],
  ["Corrected base", 87.0625, 87.25, 82.75, 24.635, 25.375],
  ["FP32 reference", 88.5, 90.75, 86, 18.573, 25.1875],
];
function Results() {
  const [m, set] = useState(0);
  return (
    <section id="results">
      <h2>Earlier Qwen research evaluation</h2>
      <p>
        We tested Qwen2.5-1.5B-Instruct on 400 held-out ARC-Easy questions and
        64 WikiText passages. Each question appeared in its original order and
        four rotations.
      </p>
      <div className="tabs">
        {metrics.map((t, i) => (
          <button key={i} aria-pressed={m === i} onClick={() => set(i)}>
            {t}
          </button>
        ))}
      </div>
      {final.map((row, i) => (
        <div key={i} className="bar">
          <span>{row[0]}</span>
          <div>
            <b style={{ width: row[m + 1] * (m === 3 ? 2.5 : 1) + "%" }} />
          </div>
          <strong>
            {row[m + 1]}
            {m !== 3 ? "%" : ""}
          </strong>
        </div>
      ))}
      <p className="note">
        {
          [
            "Mean accuracy across four rotations. The corrected model’s 95% interval was 84.25–89.75%.",
            "Accuracy with the dataset’s original answer order.",
            "Share of questions where all four rotations led to the same answer text, even when incorrect.",
            "Lower is better. The chart spans 0–40. Each model predicted the same 8,128 tokens.",
            "How often the model chose C. Each letter was correct exactly 25% of the time.",
          ][m]
        }
      </p>
      <p>
        The corrected result requires a private rank‑6 adapter and a 16‑byte
        answer offset. The package includes the base codec and upgrade path.
        Model weights and trained corrections are excluded.
      </p>
      <div className="links">
        {["Final", "Phase9", "Phase8"].map((t) => (
          <a key={t} download href={"/data/Bitloom_" + t + "_Verification.csv"}>
            {t.replace("Phase", "Phase ")} CSV <Download />
          </a>
        ))}
      </div>
    </section>
  );
}
function Delivery({ home }) {
  const [tier, select] = useState(3),
    [speed, change] = useState(100),
    [data, show] = useState(null);
  useEffect(() => {
    const c = new AbortController();
    show(null);
    if (home) return;
    fetch("/api/transfer?tier=" + tier + "&speed=" + speed, {
      signal: c.signal,
    })
      .then((r) => r.json())
      .then(show)
      .catch((e) => {
        if (!c.signal.aborted) show(false);
      });
    return () => c.abort();
  }, [tier, speed]);
  return (
    <>
      {home ? (
        <>
          {" "}
          <div className="hero">
            <div className="meta">
              <a href="/LICENSE.txt">MIT license</a>
              <span>v0.11.0rc2　·　Python 3.10+</span>
            </div>
            <h1>Bitloom</h1>
            <p>
              Download a local AI model and reuse shared weights when you upgrade. <br className="desktop"/>Open source for Python, the terminal and Bitloom Studio.
            </p>
            <div className="actions">
              <a href="#quickstart">
                Quick start <ArrowRight />
              </a>
              <a href={pypi}>
                PyPI <ArrowUpRight />
              </a>
              <a href={pdf}>
                Paper <ArrowUpRight />
              </a>
            </div>
            <Film />
          </div>
          <QuickStart /><Upgrade />
          <section>
            <h2>Contributors welcome</h2>
            <p>
              I’d love to see how Bitloom behaves on your hardware. Try
              interrupting a transfer, compare the cache before and after an
              upgrade, or help build a packed CPU decoder. Documentation fixes
              are welcome too.
            </p>
            <div className="links">
              <a href="/contribute/">
                Contribution guide <ArrowRight />
              </a>
              <a href="/benchmarks/">
                Benchmark data <ArrowRight />
              </a>
            </div>
          </section>
        </>
      ) : (
        <>
          <section id="method">
            <h2>How a direct upgrade works</h2>
            <div className="cols">
            <div><h3>01　Select</h3><p>Choose a published GGUF within budget. A cold install retrieves all parts of that variant. You can skip the larger source checkpoint.</p></div>
            <div><h3>02　Reuse</h3><p>For a compatible single-file upgrade, Bitloom compares tensor names, dimensions and types. It copies candidate spans of at least 1 MiB and requests missing byte ranges.</p></div>
            <div><h3>03　Verify</h3><p>The new file must match the published SHA-256. A failed reconstruction is discarded. The smaller file stays available.</p></div>
            </div><div className="links"><a href="/docs/">Try the Python API <ArrowRight/></a></div></section>
            <section><h2>Prepared previews</h2><p>A model owner can pack a compatible GGUF into a preview and deferred data. A receiver can install the preview, then refine it to the exact original file. Preview quality can drop. This workflow needs a prepared registry.</p><div className="links"><a href="/docs/private/">Prepare a private model <ArrowRight/></a></div></section>
            <section><h2>Earlier research codec</h2><p>The calculator below uses the original Qwen2.5 1.5B research package. Direct GGUF downloads use the sizes published for each variant.</p>
            <div className="cols">
              <div>
                <h3>01　Encode</h3>
                <p>
                  The encoder groups weights and builds a nested set of values.
                  The first package includes a coarse estimate and extra
                  precision for selected weights.
                </p>
              </div>
              <div>
                <h3>02　Verify</h3>
                <p>
                  The receiver checks the manifest and file hashes before
                  decoding. A verified cache lets you resume at the next layer.
                </p>
              </div>
              <div>
                <h3>03　Refine</h3>
                <p>
                  Each new layer narrows the range of possible values. The
                  receiver reuses the previous download and reconstructs dense
                  FP32 weights.
                </p>
              </div>
            </div>
            <div className="calc">
              <label>
                Link speed{" "}
                <select value={speed} onChange={(e) => change(+e.target.value)}>
                  {[5, 10, 25, 50, 100, 500, 1000].map((s) => (
                    <option value={s} key={s}>
                      {s} Mbps
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Precision{" "}
                <select value={tier} onChange={(e) => select(+e.target.value)}>
                  {[3, 4, 8].map((n) => (
                    <option value={n} key={n}>
                      {n}-bit
                    </option>
                  ))}
                </select>
              </label>
              <strong>
                {data ? data.seconds.toFixed(1) + " s" : "—"} from empty cache
              </strong>
            </div>
            <p className="note">
              Ideal transfer time for the codec alone. Excludes overhead,
              correction files and decoding.
            </p>
          </section>
          <section>
            <h2>What each layer adds</h2>
            <Table
              heads={["Tier", "New bytes", "Total bytes"]}
              rows={[
                ["Mixed 3-bit", "628,914,041", "628,914,041"],
                ["4-bit", "175,733,888", "804,647,929"],
                ["8-bit", "771,986,432", "1,576,634,361"],
              ]}
            />
            <p>
              Bitloom divides matrix weights into groups of 64. A shared scale
              describes each group. The first three bits identify a coarse
              value, with a fourth bit already present for selected matrices and
              embedding rows.
            </p>
            <p>
              The next transfer fills in the missing fourth bits. The last
              transfer supplies four more bits per encoded value. Each step
              refines the same weights, so a receiver can stop at any tier.
            </p>
            <a href="/benchmarks/">
              Compare the results <ArrowRight />
            </a>
          </section>
        </>
      )}
    </>
  );
}
function Shell({ code, python = false, language }) {
  const [label, set] = useState("Copy");
  const chunks = python
    ? code.split(
        /("[^"\n]*"|\b(?:import|from|in|with|as|for|assert|True|None|False)\b|\b\d+\b|\b\w+(?=\())/g,
      )
    : code.split(
        /("[^"\n]*"|'[^'\n]*'|--?[a-zA-Z][\w-]*|\b(?:python3?|bitloom|bitloom_cli|git|pip|source|export)\b|\b\d+\b|\b[A-Z]{2,}\b|[>$=])/g,
      );
  return (
    <div className="snippet">
      <div className="codehead">
        {language || (python ? "Python" : "Shell")}
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              set("Copied");
            } catch {
              set("Select to copy");
            }
          }}
        >
          {label === "Copied" ? <Check /> : <Copy />}
          {label}
        </button>
      </div>
      <pre tabIndex={0}>
        <code>
          {chunks.map((t, i) =>
            i % 2 ? (
              <span
                key={i}
                className={
                  /^['"]/.test(t)
                    ? "str"
                    : t.startsWith("-") ||
                        (python &&
                          /^(import|from|in|with|as|for|assert|True|None|False)$/.test(
                            t,
                          ))
                      ? "flag"
                      : /^[A-Z0-9$=>]/.test(t)
                        ? "num"
                        : "cmd"
                }
              >
                {t}
              </span>
            ) : (
              t
            ),
          )}
        </code>
      </pre>
    </div>
  );
}
function Table({ heads, rows }) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            {heads.map((x) => (
              <th key={x}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((x, i) => (
                <td key={i}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Film(){
 const [failed,fail]=useState(false);
 const [attempt,retry]=useState(0);
 return <figure className="watch">
 <video key={attempt} className="hero-film" aria-label="The Last Download, English" poster="/film-poster.jpg" controls playsInline muted loop autoPlay={!window.matchMedia("(prefers-reduced-motion: reduce)").matches} preload="metadata" onError={e=>{if(e.target===e.currentTarget)fail(true)}} onLoadedMetadata={()=>fail(false)} onPlaying={()=>fail(false)}>
 <source src="/media/bitloom-hd.mp4" type="video/mp4" />
 <source src="/media/bitloom.webm" type="video/webm" onError={e=>{fail(true)}}/>
 </video>
 <figcaption><span>The Last Download　/　02:00</span><a href="/media/bitloom-hd.mp4" download>Download film <Download size={14}/></a></figcaption>
 {failed&&<div role="alert">Playback interrupted. <button onClick={()=>{fail(false);retry(attempt+1)}}>Try again</button> or <a href="/media/bitloom.webm">open WebM</a>.</div>}
 </figure>
}
function Upgrade(){
 const [idx,set]=useState(0);
 const [low,high,reuse]=[[270590880,289944480,82080928],[986048768,1125050624,349153536]][idx];
 const mb=n=>(n/1e6).toFixed(2)+" MB";
 return <section className="upgrade"><div className="docmeta">Q4_K_M　→　Q5_K_M</div><h2>How much can you reuse?</h2>
 <div className="tabs">{["SmolLM2 360M","Qwen2.5 1.5B"].map((v,i)=><button key={v} aria-pressed={idx===i} onClick={()=>set(i)}>{v}</button>)}</div>
 <div aria-live="polite"><div className="meterlabels"><span>Download {mb(high-reuse)}</span><strong>Reuse {mb(reuse)}</strong></div>
 <div className="meter"><div style={{width:(100*reuse/high)+"%"}}/></div>
 <p>With Q4 already cached, Bitloom saved <b>{(100*reuse/high).toFixed(2)}%</b> of the {mb(high)} Q5 transfer in this trial. Starting from scratch, Q4 plus the upgrade cost {mb(low+high-reuse)}. If you only need Q5, download it directly.</p></div>
 <div className="links"><a href="/docs/studio/">Try an upgrade <ArrowRight/></a><a href="/docs/private/">Private models <ArrowRight/></a></div></section>
}
function QuickStart() {
  const [pip, setPip] = useState(true);

  return (
    <section id="quickstart">
      <div className="guide homeguide">
        <div>
          <h2>Quick start</h2>
          <p>
            {pip
              ? "Install Bitloom in your Python environment."
              : "Clone the GitHub repository for local development."}{" "}
            Start Ollama, launch Studio, then choose Download directly from Hugging Face. Leave reuse off for the first model.
          </p>
          <div className="links">
            <a href="/docs/">
              Python API <ArrowRight />
            </a>
            <a href="/docs/cli/">
              CLI guide <ArrowRight />
            </a>
            <a href="/docs/studio/">Studio guide <ArrowRight /></a>
            <a href={pypi}>
              PyPI <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="installbox">
          <div className="tabs">
            <button onClick={() => setPip(true)} aria-pressed={pip}>
              pip install
            </button>
            <button onClick={() => setPip(false)} aria-pressed={!pip}>
              GitHub
            </button>
          </div>
          <Shell
            key={String(pip)}
            code={
              pip
                ? install + "\nbitloom studio"
                : clone + "\nbitloom studio"
            }
          />
        </div>
      </div>
    </section>
  );
}
function Resources() {
  return (
    <section>
      <h2>Project links</h2>
      <div className="links">
        <a href={repo}>
          GitHub <ArrowUpRight />
        </a>
        <a href={pypi}>
          PyPI · {installTarget} <ArrowUpRight />
        </a>
        <a href={repo + "/tree/main/examples"}>
          Python examples <ArrowUpRight />
        </a>
        <a href={repo + "/issues"}>
          Issues <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
function Contribute() {
  return (
    <>
      <section>
        <h2>Where you can help</h2>
        <p>
          I’m looking for contributors who can test Bitloom on different
          machines, improve the decoder or challenge the benchmarks. A small,
          reproducible bug report is a good first contribution.
        </p>
        {[
          [
            "Test interrupted downloads",
            "Stop a local transfer halfway through. Restart it and check that partial files never replace a verified cache entry. Include the failing case and a regression test.",
          ],
          [
            "Build a packed inference kernel",
            "Start with one CPU projection. Compare its output to dense decoding on the same inputs. Report the largest error, peak memory and tokens per second.",
          ],
          [
            "Reproduce the evaluation",
            "Compare the public base against another method at the same serialized size. Use a fresh sample, keep every question’s rotations together and publish your evaluation settings.",
          ],
        ].map(([title, body], i) => (
          <article key={title}>
            <h3>
              0{i + 1}　{title}
            </h3>
            <p>{body}</p>
          </article>
        ))}
      </section>
      <section>
        <h2>Prepare a contribution</h2>
        <p>
          Fork the repository on GitHub. Clone your fork, create a branch and
          run the tests before submitting a pull request. Replace YOUR_USERNAME
          with your GitHub username.
        </p>
        <Shell
          code={
            clone.replace(repo, "https://github.com/YOUR_USERNAME/bitloom") +
            "\ngit switch -c test/cache-recovery\npython -m unittest discover -s tests\ngit diff --check"
          }
        />
        <p>
          Include your operating system, Python version, hardware, expected
          behavior and the exact steps to reproduce it. Keep credentials, model
          weights, dataset text and private corrections out of patches.
        </p>
        <p>
          Open an issue for a larger proposal or submit a pull request with the
          test results.
        </p>
        <div className="links">
          <a href={repo + "/fork"}>
            Fork on GitHub <ArrowUpRight />
          </a>
          <a href={repo + "/issues"}>
            Issues <ArrowUpRight />
          </a>
          <a href={repo + "/blob/main/CONTRIBUTING.md"}>
            Contributor guide <ArrowUpRight />
          </a>
          <a href="/LICENSE.txt">
            MIT license <ArrowUpRight />
          </a>
        </div>
      </section>
      <Resources />
    </>
  );
}
function Research() {
  return (
    <>
      <section>
        <h2>
          Progressive delivery of quantized language models under a fixed
          download budget
        </h2>
        <p className="note">
          Jashanpreet Singh Dingra　·　13 December 2026　·　8 pages
        </p>
        <p>
          Can a small first download support useful inference while keeping
          every byte available for later upgrades? The study tests a mixed
          three-bit prefix, a learned correction and a full-precision reference
          on identical examples.
        </p>
        <div className="links">
          <a href={pdf}>
            Read the paper <ArrowUpRight />
          </a>
          <a href="/benchmarks/">
            Data tables <ArrowRight />
          </a>
        </div>
      </section>
      <section>
        <h2>Inside the experiment</h2>
        {[
          [
            "Why rotate answer choices?",
            "The mixed base chose C on 71.56% of balanced trials. Rotating options places the correct answer in each position exactly once. Mapping the predictions back to answer text reveals how often the model changes its mind.",
          ],
          [
            "What did the correction change?",
            "A rank-six adapter updates query and value projections. Four calibration values adjust the final answer logits. Only the adapter affects language loss. The held-out test measured both changes together.",
          ],
          [
            "What remains uncertain?",
            "The corrected score improved on 319 questions relative to the base, tied on 54 and dropped on 27. Its 95% accuracy interval spans 84.25–89.75%. The passage-based perplexity interval spans 22.06–27.62. Both include values outside the targets.",
          ],
          [
            "Can I reproduce the result?",
            "The GitHub repository includes the codec, CLI, tests and aggregate data. The strongest result requires private trained files. The higher tiers were tested for transfer only.",
          ],
        ].map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
function Bench() {
  return (
    <><Upgrade /><section><h2>What the tests covered</h2><p>We tested Q4_K_M and Q5_K_M on Linux CPU with Ollama 0.40.22. Both reconstructed Q5 files matched the published hashes. All four cached repeats fetched zero weight bytes. Timings varied and fewer bytes did not guarantee a faster download.</p>
    <Table heads={["Variant","General / 16","Arithmetic / 40","Install time"]} rows={[["SmolLM2 360M Q4",0,0,"65.24 s"],["SmolLM2 360M Q5",0,0,"156.12 s"],["Qwen2.5 1.5B Q4",7,33,"284.45 s"],["Qwen2.5 1.5B Q5",10,32,"311.83 s"]]}/>
    <p>Strict scoring required the entire trimmed response to match. Even an explanation with the correct answer could fail. These 224 short development responses do not establish overall quality. Each timing is one observation.</p>
    <p>For a separate 100.59 GB Mistral Q6_K export, nine range reads across three shards retrieved 3,194,880 bytes. This checked the layout and large offsets only. Full installation and inference at that scale remain untested.</p></section>
      <Results />
      <section>
        <h2>Evaluation thresholds</h2>
        <p>
          The corrected model passed all four thresholds on this sample. The
          relative size limit left only 71,841 whole bytes to spare.
        </p>
        <Table
          heads={["Measure", "Target", "Corrected"]}
          rows={[
            ["Download", "≤ 640,000,000 B", "630,581,903 B"],
            ["Share of 8-bit tier", "≤ 40%", "39.99544%"],
            ["Balanced accuracy", "≥ 85%", "87.0625%"],
            ["WikiText perplexity", "≤ 25", "24.6346"],
          ]}
        />
        <p>
          The base accounts for 628,914,041 bytes. The adapter adds 1,667,846
          bytes and the answer offset adds 16. These are measured payload bytes.
          Runtime memory and inference speed remain unmeasured.
        </p>
      </section>
      <section>
        <h2>Development checkpoints</h2>
        <p>
          These results use 200 development questions and 32 passages. Each row
          shows 1,536 training steps. We froze the calibrated rank-six
          checkpoint before measuring the separate final sample.
        </p>
        <Table
          heads={["Adapter", "Raw accuracy", "Calibrated", "Perplexity"]}
          rows={[
            ["Rank 2", "82.75%", "82.75%", "24.892"],
            ["Rank 4", "83.375%", "83.75%", "24.848"],
            ["Rank 6", "84.625%", "84.75%", "24.115"],
          ]}
        />
        <p className="note">
          Accuracy is rotation-balanced. Rank six also used a different training
          recipe.
        </p>
        <a href="/research/">
          Explore the study <ArrowRight />
        </a>
      </section>
    </>
  );
}
const routes = {
  "": ["Overview", <Delivery home />],
  method: ["Method", <Delivery />],
  benchmarks: ["Benchmarks", <Bench />],
  docs: ["Docs", <><Manual Shell={Shell}/><Resources/></>],
  research: ["Research", <Research />],
  contribute: ["Contribute", <Contribute />],
};
const slug = location.pathname.split("/")[1].replace(/^index\.html$/, "");
function App() {
  const [open, menu] = useState(false),
    [dark, toggle] = useState(
      document.documentElement.dataset.theme === "dark",
    );
  function theme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    toggle(!dark);
    try {
      localStorage.setItem("bitloom-theme", next);
    } catch {}
  }
  return (
    <main id="top">
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") menu(false);
        }}
      >
        <a className="brand" href="/">
          <img src="/mark.svg" width="29" alt="" />
          Bitloom
        </a>
        <nav className={open ? "visible" : ""}>
          {Object.entries(routes).map(([id, [title]]) => (
            <a
              key={id}
              href={id ? "/" + id + "/" : "/"}
              aria-current={slug === id ? "page" : undefined}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            aria-label={dark ? "Use light theme" : "Use dark theme"}
            onClick={theme}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="git" href={repo} title={project.github}>
            GitHub <ArrowUpRight />
          </a>
          <button
            className="menu"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => menu(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {slug && (
        <div className="title">
          <h1>{routes[slug]?.[0] || "Page unavailable"}</h1>
          {slug === "docs" ? (
            <a href={pypi}>
              PyPI <ArrowUpRight />
            </a>
          ) : (
            <a href={slug === "contribute" ? "/docs/cli/" : "/contribute/"}>
              {slug === "contribute" ? "Setup guide" : "Contribute"}{" "}
              <ArrowRight />
            </a>
          )}
        </div>
      )}
      {routes[slug]?.[1] ?? <section><a href="/">Back to overview</a></section>}
      <Creatures />
      <footer>
        <span>Bitloom　 ·　 Jashanpreet Singh Dingra</span>
        <a href={repo} title={project.github}>
          GitHub <ArrowUpRight />
        </a>
        <a href={pypi}>
          PyPI <ArrowUpRight />
        </a>
        <a href="/LICENSE.txt">License</a>
        <a href="/third-party.txt">Attribution</a>
        <a href="#top" aria-label="Top">
          <ArrowUp />
        </a>
      </footer>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
