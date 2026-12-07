import type { Metadata } from "next"
import { DownloadButton } from "./DownloadButton"

export const metadata: Metadata = {
  title: "Euan Smith — CV",
  description: "Curriculum Vitae — Euan Smith",
  alternates: { canonical: "/cv" },
}

export default function CVPage() {
  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: white !important;
          color: black !important;
        }

        .cv-root {
          background: white;
          color: #111;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 11pt;
          line-height: 1.5;
          max-width: 750px;
          margin: 0 auto;
          padding: 40px 40px 60px;
        }

        .cv-header {
          border-bottom: 2px solid #111;
          padding-bottom: 10px;
          margin-bottom: 18px;
        }

        .cv-name {
          font-size: 22pt;
          font-weight: bold;
          margin-bottom: 4px;
        }

        .cv-contact {
          font-size: 9.5pt;
          color: #333;
          display: flex;
          flex-wrap: wrap;
          gap: 0 16px;
        }

        .cv-contact a {
          color: #1a4fd6;
          text-decoration: underline;
        }

        .cv-section {
          margin-bottom: 16px;
        }

        .cv-section-title {
          font-size: 10pt;
          font-weight: bold;
          text-transform: uppercase;
          border-bottom: 1px solid #aaa;
          padding-bottom: 2px;
          margin-bottom: 8px;
        }

        .cv-entry {
          margin-bottom: 10px;
        }

        .cv-entry-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 4px;
        }

        .cv-entry-title {
          font-weight: bold;
          font-size: 10.5pt;
        }

        .cv-entry-sub {
          font-style: italic;
          font-size: 9.5pt;
          color: #444;
        }

        .cv-entry-note {
          font-size: 9.5pt;
          color: #444;
          margin-top: 1px;
          margin-bottom: 3px;
        }

        .cv-list {
          list-style: disc outside;
          padding-left: 18px;
          margin-top: 3px;
        }

        .cv-list li {
          margin-bottom: 2px;
          font-size: 10pt;
        }

        .cv-para {
          font-size: 10pt;
          color: #222;
        }

        .cv-inline-list {
          font-size: 10pt;
          color: #222;
        }

        .cv-certs-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px 24px;
          font-size: 10pt;
        }

        .cv-cert-item {
          padding: 1px 0;
        }

        .cert-status {
          font-size: 8.5pt;
          color: #666;
          margin-left: 4px;
        }

        .print-only-hidden {
          margin-bottom: 24px;
          text-align: right;
        }


        @media print {
          .print-only-hidden { display: none !important; }
          .cv-root { padding: 11mm 14mm 0; max-width: 100%; line-height: 1.3; font-size: 9.5pt; background: white; min-height: 296mm; }
          html, body { margin: 0; background: white !important; width: auto !important; }
          body > *:not(main) { display: none !important; }
          html, body { background-color: white !important; }
          .cv-root { width: 100%; }
          .cv-list { list-style: disc outside; }
          @page { size: A4; margin: 0; }
          .cv-name { font-size: 18pt; margin-bottom: 2px; }
          .cv-header { padding-bottom: 6px; margin-bottom: 9px; }
          .cv-section { margin-bottom: 8px; }
          .cv-section-title { font-size: 9.5pt; margin-bottom: 4px; }
          .cv-entry { margin-bottom: 5px; }
          .cv-entry-title { font-size: 9.5pt; }
          .cv-entry-sub, .cv-entry-note, .cv-contact { font-size: 8.75pt; }
          .cv-list { margin-top: 1px; padding-left: 14px; }
          .cv-list li, .cv-para, .cv-inline-list { font-size: 9.25pt; margin-bottom: 1px; }
        }

        @media (max-width: 600px) {
          .cv-root { padding: 24px 20px 40px; }
          .cv-certs-grid { grid-template-columns: 1fr; }
          .cv-entry-header { flex-direction: column; }
          .cv-contact { gap: 6px 16px; }
          .cv-contact a { display: inline-block; padding: 4px 0; }
        }
      `}</style>

      <main className="cv-root">
        {/* Download button */}
        <div className="print-only-hidden">
          <DownloadButton />
        </div>

        {/* Header */}
        <div className="cv-header">
          <h1 className="cv-name">Euan Smith</h1>
          <div className="cv-contact">
            <a href="https://maps.google.com/?q=Dublin,+Ireland" target="_blank" rel="noopener noreferrer">Dublin, Ireland</a>
            <a href="mailto:business.euan@hotmail.com">business.euan@hotmail.com</a>
            <a href="https://github.com/EuanSmith2" target="_blank" rel="noopener noreferrer">github.com/EuanSmith2</a>
            <a href="https://www.linkedin.com/in/euansmith2/" target="_blank" rel="noopener noreferrer">linkedin.com/in/euansmith2</a>
          </div>
        </div>

        {/* Summary */}
        <div className="cv-section">
          <h2 className="cv-section-title">Summary</h2>
          <p className="cv-para">
            First-year Digital Forensics and Cyber Security student at TU Dublin and researcher and software developer at
            the European Digital Media Observatory (EDMO) Ireland. I build Python data pipelines and machine learning
            tools from scratch, including the pipeline behind a 25,000+ article research dataset and a NumPy classifier
            for heavily imbalanced data.
          </p>
        </div>

        {/* Experience */}
        <div className="cv-section">
          <h2 className="cv-section-title">Experience</h2>

          <div className="cv-entry">
            <div className="cv-entry-header">
              <h3 className="cv-entry-title">Researcher and Software Developer</h3>
              <div className="cv-entry-sub">Jun 2026 &ndash; Present</div>
            </div>
            <div className="cv-entry-note">European Digital Media Observatory (EDMO) Ireland, the EU&rsquo;s Irish disinformation research hub, at Dublin City University</div>
            <ul className="cv-list">
              <li>Automated the hub&rsquo;s weekly fact-check round-up, which staff had written by hand: a Python pipeline parses new TheJournal.ie fact-checks, formats them to house style and posts a draft through the WordPress REST API. It runs unattended on GitHub Actions, backed by a 59-test suite and failure alerts.</li>
              <li>Scraped 25,000+ news articles and built the data parsing and cleaning that turned them into a 12-table dataset for a study of foreign information manipulation (FIMI), and wrote the documentation that shipped with it. EDMO passed the data to the ADAPT Centre at Trinity College Dublin, where I now work with researchers on the follow-on analysis.</li>
              <li>Supporting the research and writing of an upcoming EDMO report on a coordinated network of inauthentic, automated news sites, including how fast stories spread from site to site.</li>
              <li>Built a 240-item fact-check archive for edmohub.ie covering May 2025 to Oct 2026.</li>
            </ul>
          </div>
        </div>

        {/* Education */}
        <div className="cv-section">
          <h2 className="cv-section-title">Education</h2>
          <div className="cv-entry">
            <div className="cv-entry-header">
              <h3 className="cv-entry-title">BSc (Hons) Digital Forensics and Cyber Security, Technological University Dublin</h3>
              <div className="cv-entry-sub">Sep 2026 &ndash; Present</div>
            </div>
            <div className="cv-entry-note">
              Year 1 of 4, expected 2030. Modules: Fundamentals of Programming, Networking Basics, Computer Organisation
              and Architecture, Cybersecurity Fundamentals. Cisco Networking Academy: CCNA Introduction to Networks, IT
              Essentials, Introduction to Cybersecurity, Getting Started with Cisco Packet Tracer. Elected class
              representative, Oct 2026.
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="cv-section">
          <h2 className="cv-section-title">Skills</h2>
          <p className="cv-inline-list">
            <strong>Languages:</strong> Python, TypeScript, JavaScript, Bash, HTML/CSS<br />
            <strong>AI and data:</strong> machine learning (logistic regression, active learning), LLM agents, agentic workflows, NumPy, pandas, data parsing, web scraping, computer vision, Ollama<br />
            <strong>Engineering:</strong> API design, FastAPI, Docker, Git, GitHub Actions, automated testing, Linux, SQLite, Next.js, React<br />
            <strong>Security and networking:</strong> Kali Linux, Wireshark, Cisco Packet Tracer, OSINT, web application security
          </p>
        </div>

        {/* Projects */}
        <div className="cv-section">
          <h2 className="cv-section-title">Projects</h2>

          <div className="cv-entry">
            <h3 className="cv-entry-title">RadicalMap <span className="cv-entry-sub">&middot; NumPy, FastAPI, SQLite &middot; github.com/EuanSmith2/radicalmap</span></h3>
            <ul className="cv-list">
              <li>Research tool that maps extremist content networks on short-form video platforms from public metadata. v1.0 published on Zenodo (DOI 10.5281/zenodo.22083807).</li>
              <li>Implemented a machine learning classifier from scratch in NumPy: three logistic regression heads with class weighting for heavily imbalanced labels, plus an active-learning loop that chooses which items a person should label next.</li>
            </ul>
          </div>

          <div className="cv-entry">
            <h3 className="cv-entry-title">NZT-48 <span className="cv-entry-sub">&middot; Ollama, Claude, Telegram &middot; github.com/EuanSmith2/NZT-48</span></h3>
            <ul className="cv-list">
              <li>Self-hosted LLM agent system: seven agents run as agentic workflows with Obsidian-based memory and a Telegram interface. Routing simple messages to a local Qwen2.5 3B model answers them in under a second and saves the larger model for reasoning.</li>
            </ul>
          </div>

          <div className="cv-entry">
            <h3 className="cv-entry-title">Career Quest <span className="cv-entry-sub">&middot; TypeScript, React, Notion API &middot; github.com/EuanSmith2/career-quest</span></h3>
            <ul className="cv-list">
              <li>Built in one day with two teammates at the Notion &times; Dublin AI Week Student Hackathon: a Duolingo-style app teaching 12 cyber security careers through 480 sourced questions, with Notion as the backend and 17 passing tests.</li>
            </ul>
          </div>

          <div className="cv-entry">
            <h3 className="cv-entry-title">Online influence networks and recommendation algorithms <span className="cv-entry-sub">&middot; research</span></h3>
            <ul className="cv-list">
              <li>Researched how networks of automated accounts and sites push content, and how recommendation algorithms steer users toward extreme material, using a controlled two-account experiment. Presented the findings to about 60 students.</li>
            </ul>
          </div>
        </div>

        {/* Selections and awards */}
        <div className="cv-section">
          <h2 className="cv-section-title">Selections and Awards</h2>
          <ul className="cv-list">
            <li><strong>Break the Agent</strong>, AI agent security CTF at Dublin AI Week: 5th place with team JetSec, Oct 2026.</li>
            <li><strong>Council of Europe</strong>: selected by the 46-member-state intergovernmental organisation for Youth Facing Disinformation: Why Journalists Matter at its Strasbourg headquarters, Nov 2026, with travel funded by the Council.</li>
            <li><strong>ChangingTIDE</strong>: selected for the four-person Ireland national team of a European Commission-funded (CERV) programme countering disinformation and foreign information manipulation, coordinated by TEPSA in Brussels with DCU as Irish partner. Completed the Brussels Campaign Lab, Oct 2026.</li>
          </ul>
        </div>

        {/* Certifications */}
        <div className="cv-section">
          <h2 className="cv-section-title">Certifications</h2>
          <p className="cv-inline-list">
            Stanford Online: Cryptography I &nbsp;&middot;&nbsp; IBM Z Xplore: Concepts &nbsp;&middot;&nbsp; Cisco: Introduction to Cybersecurity
          </p>
        </div>
      </main>
    </>
  )
}
