import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const issueKeyPattern = /^[A-Z][A-Z0-9]*-[1-9]\d*$/i;

async function readJson(response) {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (!data) {
      throw new Error("The local API is unavailable. Start the backend with `npm run dev:backend` from the SRC folder.");
    }
    throw new Error(data?.error || "The request could not be completed.");
  }
  if (!data) {
    throw new Error("The server returned an invalid response.");
  }
  return data;
}

function App() {
  const [issueKey, setIssueKey] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [copyState, setCopyState] = useState("");
  const [configuration, setConfiguration] = useState(null);

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then(readJson)
      .then((health) => {
        if (active) setConfiguration(health);
      })
      .catch(() => {
        if (active) setConfiguration({ available: false });
      });
    return () => {
      active = false;
    };
  }, []);

  async function generate(event) {
    event.preventDefault();
    const key = issueKey.trim().toUpperCase();
    setError("");
    setNotice("");
    setCopyState("");

    if (!issueKeyPattern.test(key)) {
      setError("Enter a valid Jira issue key, for example VWO-123.");
      return;
    }

    setLoading(true);
    setResult(null);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ issueKey: key })
      });
      const data = await readJson(response);
      setResult(data);
    } catch (caught) {
      if (caught instanceof TypeError) {
        setConfiguration({ available: false });
        setError("Cannot reach the local app server. Start the backend and frontend from the SRC folder, then retry.");
      } else {
        setError(caught instanceof Error ? caught.message : "Could not generate the strategy.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function copyStrategy() {
    if (!result?.strategy) return;
    try {
      await navigator.clipboard.writeText(result.strategy);
      setCopyState("Strategy copied to clipboard.");
    } catch {
      setCopyState("Clipboard access is unavailable. Select and copy the strategy text.");
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Strategy Studio home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M7 7.5h11.5a6.5 6.5 0 0 1 0 13H7v-13Z" />
              <path d="M7 14h10a5.25 5.25 0 0 1 0 10.5H7V14Z" />
              <path d="m22 5 1.1 3.1L26 9.2l-2.9 1.1L22 13l-1.1-2.7L18 9.2l2.9-1.1L22 5Z" />
            </svg>
          </span>
          <span>Strategy<span className="brand-light">Studio</span></span>
        </a>
        <div className="topbar-meta">
          <span className="topbar-label">QA WORKSPACE</span>
          <span className="avatar" aria-label="QA workspace">QA</span>
        </div>
      </header>

      <section className="intro">
        <div className="eyebrow"><span className="eyebrow-dot" /> TEST PLANNING, ACCELERATED</div>
        <h1>Turn a Jira ticket into<br /><span>a thoughtful test strategy.</span></h1>
        <p>Start with an issue key. Your strategy follows the team’s planning template, with gaps called out instead of guessed.</p>
      </section>

      <section className="workspace" aria-label="Test strategy builder">
        <div className="input-panel">
          <div className="panel-heading">
            <span className="step-number">01</span>
            <div>
              <h2>Choose an issue</h2>
              <p>We’ll use the issue details as the strategy brief.</p>
            </div>
          </div>

          <form onSubmit={generate} noValidate>
            <label htmlFor="issue-key">Jira issue key</label>
            <div className="issue-input-wrap">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.25" />
                <path d="m12.5 12.5 4 4" />
              </svg>
              <input
                id="issue-key"
                name="issueKey"
                value={issueKey}
                onChange={(event) => setIssueKey(event.target.value)}
                placeholder="e.g. VWO-123"
                autoComplete="off"
                spellCheck="false"
                aria-describedby="issue-help"
                disabled={loading}
              />
            </div>
            <p className="field-help" id="issue-help">Enter a Jira key such as <code>VWO-123</code>.</p>
            <button className="generate-button" type="submit" disabled={loading}>
              {loading ? (
                <><span className="spinner" aria-hidden="true" /> Building your strategy…</>
              ) : (
                <>Generate strategy <span aria-hidden="true">→</span></>
              )}
            </button>
          </form>

          {error && <div className="error-message" role="alert">{error}</div>}

          <div className="connection-card">
            <div className={`connection-icon ${configuration?.available ? "is-ready" : ""}`} aria-hidden="true">
              {configuration?.available ? "✓" : "i"}
            </div>
            <div>
              <strong>{configuration?.available ? "Ready to build" : "Connect your tools"}</strong>
              <p>
                {!configuration
                  ? "Checking Jira and AI configuration…"
                  : configuration.available
                    ? "Jira and AI are configured for this workspace."
                    : configuration.jiraConfigured === false || configuration.aiConfigured === false
                      ? "Add Jira and AI credentials to the server environment to enable generation."
                      : "Start the backend and configure Jira and AI to enable generation."}
              </p>
            </div>
            <span className={`status-pill ${configuration?.available ? "ready" : ""}`}>
              {configuration?.available ? "READY" : "SETUP"}
            </span>
          </div>
          <p className="privacy-note">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="3" y="7" width="10" height="7" rx="1.5" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
            </svg>
            Issue details are sent to the configured AI provider to create your strategy.
          </p>
        </div>

        <div className="result-panel" aria-live="polite">
          <div className="result-header">
            <div className="panel-heading">
              <span className="step-number">02</span>
              <div>
                <h2>Your test strategy</h2>
                <p>Template-led. Ready for review.</p>
              </div>
            </div>
            {result && (
              <button className="copy-button" type="button" onClick={copyStrategy}>
                <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <rect x="6" y="6" width="9" height="10" rx="1.5" />
                  <path d="M12 6V3.5A1.5 1.5 0 0 0 10.5 2h-7A1.5 1.5 0 0 0 2 3.5v8A1.5 1.5 0 0 0 3.5 13H6" />
                </svg>
                Copy
              </button>
            )}
          </div>

          {result ? (
            <div className="strategy-content">
              <div className="strategy-meta">
                <span className="issue-badge">{result.issueKey}</span>
                <span className="generated-label">AI-GENERATED · REVIEW REQUIRED</span>
              </div>
              <pre className="strategy-text">{result.strategy}</pre>
              {copyState && <p className="copy-status" role="status">{copyState}</p>}
            </div>
          ) : (
            <div className={`empty-state ${loading ? "is-loading" : ""}`}>
              {loading ? (
                <>
                  <span className="large-spinner" aria-hidden="true" />
                  <strong>Reading your ticket</strong>
                  <p>Gathering issue context and shaping the strategy.</p>
                </>
              ) : (
                <>
                  <div className="empty-art" aria-hidden="true">
                    <span className="art-spark">✳</span>
                    <span className="art-sheet">
                      <i /><i /><i /><b />
                    </span>
                    <span className="art-check">✓</span>
                  </div>
                  <strong>Your strategy starts here</strong>
                  <p>Enter a Jira issue key and generate a plan<br className="desktop-break" /> using the approved test strategy template.</p>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      <footer className="page-footer">
        <span>BUILT FOR BETTER TEST PLANNING</span>
        <span>Strategies are drafts and should be reviewed by QA.</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
