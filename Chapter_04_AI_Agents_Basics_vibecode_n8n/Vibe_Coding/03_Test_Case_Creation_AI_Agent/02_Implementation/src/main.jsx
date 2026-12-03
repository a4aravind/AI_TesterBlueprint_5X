import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { issueKeyPattern } from "./testCase.js";
import "./styles.css";

function App() {
  const [issueKey, setIssueKey] = useState("");
  const [error, setError] = useState("");
  const [configuration, setConfiguration] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not check server configuration.");
        return response.json();
      })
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
    setError("");
    setCopyMessage("");
    setResult(null);

    const key = issueKey.trim().toUpperCase();
    if (!issueKeyPattern.test(key)) {
      setError("Enter a valid Jira issue key, for example VWO-123.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/test-cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ issueKey: key })
      });
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("The local Jira/AI service is unavailable. Restart the app with `npm run dev` and retry.");
      }

      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "The test case could not be generated.");
      if (typeof data?.testCase !== "string" || !data.testCase.trim()) {
        throw new Error("The server returned an invalid test case response.");
      }
      setResult({ issueKey: key, testCase: data.testCase });
    } catch (caught) {
      setError(caught instanceof TypeError
        ? "Cannot reach the local Jira/AI service. Start the app with `npm run dev` and retry."
        : caught instanceof Error
          ? caught.message
          : "The test case could not be generated.");
    } finally {
      setLoading(false);
    }
  }

  async function copyTestCase() {
    if (!result?.testCase) return;
    try {
      await navigator.clipboard.writeText(result.testCase);
      setCopyMessage("Test case copied.");
    } catch {
      setCopyMessage("Clipboard access is unavailable. Select the test case text to copy it.");
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Test Case Studio home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M7 7.5h11.5a6.5 6.5 0 0 1 0 13H7v-13Z" />
              <path d="M7 14h10a5.25 5.25 0 0 1 0 10.5H7V14Z" />
              <path d="m22 5 1.1 3.1L26 9.2l-2.9 1.1L22 13l-1.1-2.7L18 9.2l2.9-1.1L22 5Z" />
            </svg>
          </span>
          <span>Test Case<span className="brand-light">Studio</span></span>
        </a>
        <span className="workspace-label">QA WORKSPACE</span>
      </header>

      <section className="intro">
        <div className="eyebrow"><span className="eyebrow-dot" /> TEMPLATE-LED TEST DESIGN</div>
        <h1>Enter one ticket ID.<br /><span>Get a review-ready test case.</span></h1>
        <p>Only the Jira issue key is needed. The ticket and its acceptance criteria must be retrieved through a configured Jira connection.</p>
      </section>

      <section className="workspace" aria-label="Jira test case creator">
        <div className="input-panel">
          <div className="panel-heading">
            <span className="step-number">01</span>
            <div>
              <h2>Enter an issue key</h2>
              <p>This is the only input required.</p>
            </div>
          </div>

          <form onSubmit={generate} noValidate>
            <label htmlFor="issue-key">Jira issue key <span className="required">Required</span></label>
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
            <p className="field-help" id="issue-help">For example, VWO-123.</p>

            <button className="generate-button" type="submit" disabled={loading}>
              {loading ? (
                <><span className="spinner" aria-hidden="true" /> Looking up ticket…</>
              ) : (
                <>Generate test case <span aria-hidden="true">→</span></>
              )}
            </button>
          </form>

          {error && <div className="error-message" role="alert">{error}</div>}

          <aside className="notice-card">
            <span className="notice-icon" aria-hidden="true">i</span>
            <div>
              <strong>
                {configuration === null
                  ? "Checking server configuration…"
                  : configuration.available
                    ? "Jira and Groq settings found"
                    : "Integration settings unavailable"}
              </strong>
              <p>
                {configuration === null
                  ? "Checking for server-side Jira and AI settings."
                  : configuration.available
                    ? "Ticket details are retrieved from Jira and sent to the configured Groq provider. Credentials stay on the server."
                    : "Configure JIRA_URL, JIRA_EMAIL, JIRA_TOKEN, and GROQ_API_KEY in the project .env file."}
              </p>
            </div>
          </aside>
        </div>

        <section className="result-panel" aria-live="polite" aria-label="Generated test case">
          <div className="result-header">
            <div className="panel-heading">
              <span className="step-number">02</span>
              <div>
                <h2>Your test case</h2>
                <p>Will follow the required test case template.</p>
              </div>
            </div>
            {result && (
              <button className="copy-button" type="button" onClick={copyTestCase}>
                <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <rect x="6" y="6" width="9" height="10" rx="1.5" />
                  <path d="M12 6V3.5A1.5 1.5 0 0 0 10.5 2h-7A1.5 1.5 0 0 0 2 3.5v8A1.5 1.5 0 0 0 3.5 13H6" />
                </svg>
                Copy
              </button>
            )}
          </div>

          {result ? (
            <div className="result-content">
              <div className="result-meta">
                <span className="issue-badge">{result.issueKey}</span>
                <span className="draft-label">AI-GENERATED · REVIEW REQUIRED</span>
              </div>
              <pre className="test-case-text">{result.testCase}</pre>
              <p className="result-disclaimer">Review the generated steps and clarify any flagged fields before execution.</p>
              {copyMessage && <p className="copy-status" role="status">{copyMessage}</p>}
            </div>
          ) : (
            <div className={`empty-state ${loading ? "is-loading" : ""}`}>
              {loading ? (
                <>
                  <span className="large-spinner" aria-hidden="true" />
                  <strong>Creating your test case</strong>
                  <p>Retrieving the Jira issue and applying the required template.</p>
                </>
              ) : (
                <>
                  <div className="empty-art" aria-hidden="true">
                    <span className="art-spark">✳</span>
                    <span className="art-sheet"><i /><i /><i /><b /></span>
                    <span className="art-check">✓</span>
                  </div>
                  <strong>Enter a Jira issue key</strong>
                  <p>Your test case will appear here after the issue is retrieved and processed.</p>
                </>
              )}
            </div>
          )}
        </section>
      </section>

      <footer className="page-footer">
        <span>BUILT FOR CAREFUL QA</span>
        <span>Review and clarify the draft before testing.</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
