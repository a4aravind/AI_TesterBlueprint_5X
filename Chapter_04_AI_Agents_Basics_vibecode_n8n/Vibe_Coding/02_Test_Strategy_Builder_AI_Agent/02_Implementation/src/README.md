# Intelligent Test Strategy Builder AI Agent

A small React app that retrieves a Jira issue by key and generates a QA test strategy using the template in `01_Plan/Test_strategy_template.md`.

## Requirements

- Node.js 18 or newer
- Jira credentials and a Groq API key configured in the agent folder's `.env` or as server environment variables:
  - `JIRA_URL`
  - `JIRA_EMAIL`
  - `JIRA_TOKEN`
  - `GROQ_API_KEY`
  - `GROQ_MODEL` (optional; defaults to `openai/gpt-oss-20b`)

The backend reads `../.env` relative to the agent folder. Credentials stay on the backend. Issue details are sent to Groq when a generation is requested and a Groq key is configured.

## Run locally

From this `src` folder, install the two small app dependencies:

```powershell
npm install --prefix backend
npm install --prefix frontend
```

Run the backend and frontend in separate terminals:

```powershell
npm run dev:backend
npm run dev:frontend
```

Open the local URL printed by Vite. Use `npm run build` to create the production frontend bundle.

## Deploy to Vercel

The project is configured as a Vercel multi-service project from this `src` folder. Vercel routes `/api/*` to the Express backend and other paths to the Vite frontend.
The backend template copy at `backend/templates/Test_strategy_template.md` is bundled with the backend; keep it synchronized with the planning-phase template when that template changes.

1. Create a Vercel project from the repository and set its **Root Directory** to `Chapter_04_AI_Agents_Basics_vibecode_n8n/Vibe_Coding/02_Test_Strategy_Builder_AI_Agent/02_Implementation/src`.
2. Select the **Services** application preset and keep both the `backend` and `frontend` services. Set the project name to `teststrategy` if available.
3. Add these values under **Settings → Environment Variables** for the Production environment (and Preview if needed). Do not upload the local `.env` file:
   - `JIRA_URL`
   - `JIRA_EMAIL`
   - `JIRA_TOKEN`
   - `GROQ_API_KEY`
   - `GROQ_MODEL` = `openai/gpt-oss-20b` (optional; this is the default)
4. Deploy the project. After deployment, add `a4aravind.teststrategy.vercel.app` under **Settings → Domains** if Vercel allows that domain for your account.

Alternatively, from this folder, authenticate with Vercel CLI in your browser and deploy:

```powershell
npx vercel@latest login
npx vercel@latest link
npx vercel@latest deploy
npx vercel@latest deploy --prod
```

The service roots and `/api` routing are in `vercel.json`. Credentials are read from Vercel's server-side environment and are never embedded in the frontend.
