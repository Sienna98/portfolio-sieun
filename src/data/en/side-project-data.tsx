// ../side-project-data.tsx 의 영문판. 내용을 고칠 때는 두 파일을 함께 수정한다.
export const kopWorkflowDataEn = [
  {
    title: "📍Key Features (commands)",
    list: [
      "/my : Lists my Jira issues with their current stage and next action",
      "/setup : Analyzes the issue → picks repo labels automatically → links a GitLab issue → creates a git worktree per repo (tag confirmation mode · night mode)",
      "/analyze : Reads the issue body, comments, attachments, Google Docs specs and Figma designs → studies the codebase → writes a work plan (3-step self-check)",
      "/build : Implements the plan → automatic lint and format → 14-step self code review (4 parallel sub-agent groups) → starts the local server",
      "/done : Creates the MR → handles AI review-bot comments in 3 categories → requests code review on Slack → deploys to staging (GitLab Pipeline / ArgoCD / Slack deploy bot / Jenkins) → opens a ticket in the shared QA space",
      "/merge : Detects QA completion → requests the merge → cleans up worktrees. /fix : applies MR review and QA feedback",
      "/watch (Night mode, since Nov 2026) : Grades unstarted issues by difficulty → queues only grades 1 and 2 → runs setup → analyze → build → done unattended (staging deploy → MR code review, line comments, fixes, redeploy → Slack review request, v3.7.0) → reports pending questions, result labels and a Slack DM. One agent per issue in parallel (v3.8.0), with a session heartbeat that self-recovers within 20 minutes of a disconnect",
      "/stats : A single-HTML dashboard of cycle time, duration by grade and review/QA waiting time, built only from Jira label history and GitLab MRs",
      "/deploy (contributed by a teammate) : Scheduled production release — collects merge requests → release branch → beta → production tag",
      "auto mode : A single /setup {KEY} auto chains setup → analyze → build → done",
    ],
  },
  {
    title: "📍AI Agent Design",
    list: [
      "Scoping work from natural language : Decides the WEB/API/CMS repo labels and worktrees from the issue body and comments alone",
      "Specs and designs → code : Reads Google Docs/Sheets/Slides automatically, and reads Figma designs directly in Chrome to extract layers and measurements (using a teammate's figma-to-ui skill)",
      "Choosing what to leave overnight : A grading sub-agent that reads only the requirements (grades 1-5, or ungraded). Only grades 1 and 2 run automatically; grade 3 and above run only after a developer checks the design and adds a force-run label",
      "Unattended runs that never guess : ABORT protocol (stop, comment the reason, roll back labels), A/B questions that mention the requester (up to 2 per issue, 3-day limit). Instructions inside answers are never executed, and answers that widen the scope are only reported",
      "Sorting AI review-bot comments : Auto-fix (lint/typos) · ask the user (design opinions) · skip (intentional design)",
      "Tracker abstraction : Gathered direct Asana calls into 13 'issue tracker operations', so the Jira migration only replaced the implementation (17 command files untouched)",
      "Learning from past work : Accumulates analysis plans as markdown and refers to similar cases next time; run events are kept permanently as JSONL logs",
      "Parallel work : An independent git worktree folder per task → several terminals at once",
      "Team differences : Deployment methods, QA formats and repos for Front Office / Vertical / Back Office / PO·PIMS / WMS are absorbed in team-pack settings, and issues that involve another team's repo are routed to that team's rules",
    ],
  },
  {
    title: "📍Results",
    list: [
      "About 80% less repetitive non-coding work per task (about 60 min → 10-15 min), saving 864 hours a year for 8 front-office developers (measured Apr 2026)",
      "92.5% command usage · about 50% fully automated success rate (Apr 2026) → with Night mode, zero hours of human attendance",
      "Night mode over 3 weeks (Nov 13 - Dec 4, 2026) : 53 issues graded · 21 run overnight → 14 completed · 5 passed QA, including 8 in a row in one night (1 h 27 min, no human intervention)",
      "Used daily by all 11 members of the Search & Discovery squad, and 5 new hires started on real issues with no ramp-up → 169 issues handled in the 5 weeks after the Jira migration (Nov 16 - Dec 22, 2026), about 22 users across 6 squads in total",
      "Expanded to Vertical (Mar 2026) → Back Office (Oct 2026) → PO/PIMS (Nov 2026) → WMS (Dec 2026), running in 6 squads on a core plugin + team packs",
      "1st place in the company AX Project Awards (Apr 2026) · submitted for the AX Dream Team Award, individual category (Nov 2026) · tech talk (Mar 11, 2026) · town hall presentation",
    ],
  },
  {
    title: "📍Tech Stack",
    list: [
      "Claude Code (Plugin · Custom Command · Skill · Sub-agent · session cron)",
      "Jira REST API (JQL · label state machine · comment mentions · date fields), Asana REST API (until Oct 2026)",
      "GitLab CLI (glab) & API, Slack Bot API, ArgoCD API, Jenkins API, Google Workspace CLI",
      "MCP (Slack, and kolon-api-tracker built in-house)",
      "git worktree, Bash status bar script, JSON task state files + JSONL event logs, Python aggregation script (/stats)",
      "macOS caffeinate + auto-approved permission session (unattended environment)",
      "Playwright (follow-up skill /dev-test), Chrome extension skills (figma-to-ui · rn-impact)",
    ],
  },
  {
    title: "📍My Contribution",
    list: [
      "Led planning, design, development, documentation and presentations (sole developer from v1 to v3.6, 30+ releases)",
      "Shipped as one of 12 plugins in the team marketplace (front-office-marketplace). Teammates' plugins kop-code-review (second code review · overnight MR review) and kop-task-grade (difficulty grading), and skills figma-to-ui (reading Figma designs) and rn-impact (app impact check), are integrated as core steps of /analyze, /build, /watch and the overnight chain",
      "About 22 people in 6 squads use it at work, and their feedback goes into each version",
    ],
  },
];

export const everAfterStatsEn = [
  { value: "₩7,960,000", label: "Total revenue · 46 paid deliveries (as of late Dec 2026)" },
  { value: "3 types", label: "Wedding · proposal · children's birthday videos" },
  { value: "14 scenes", label: "Character → storyboard → image → video" },
  { value: "Since Apr 2026", label: "9 months live · 21 n8n nodes → web admin" },
];

export const everAfterDataEn = [
  {
    title: "📍Service Flow (customer → operator)",
    list: [
      "Customer form : A public form collects 50+ items, including photos of the couple, their looks, jobs and hobbies, and their love story (first meeting, confession, hardship, turning point). Separate English form available",
      "1. Character : Gemini turns photos and descriptions into Disney Pixar-style characters → a character sheet (expressions and angles) locks consistency → operator approval",
      "2. Storyboard : 14 scenes in a 3-part structure plus a bonus ending. An LLM writes each scene's description, camera move, mood and Korean/English narration → edit or regenerate per scene",
      "3. Images : Generates a 16:9 image per scene with the character sheet attached as reference → approve or regenerate with feedback per scene",
      "4. Video : Image-to-video generation with the approved image as the first frame and set camera controls → narration TTS (3 voices) → download and delivery",
    ],
  },
  {
    title: "📍Admin Site (Next.js)",
    list: [
      "Dashboard : Orders by status, pending confirmations, total revenue and traffic source statistics",
      "Order detail : 5-step progress with approve / regenerate / feedback prompt at every step, and a scene modal where every field is editable",
      "Calendar : Wedding date, production start, deadline and YouTube upload status. Orders registered in advance are matched automatically when the form is submitted",
      "Portfolio : Upload finished videos and publish a list, with a read-only guest mode for sharing",
      "Large files : Photos and videos go straight from the browser to S3 via presigned URLs, and downloads stream through to avoid serverless memory limits",
    ],
  },
  {
    title: "📍What I Learned",
    list: [
      "From n8n to a web app : It started with Telegram approval buttons and the n8n pipeline grew to 57 nodes. Once scenes needed individual approval, I moved to a Supabase state model + Next.js admin. The web API now makes generation calls directly, and n8n only triggers batches",
      "Character consistency : Solved faces changing between scenes step by step: reference image → JSON character description → character sheet",
      'Prompt operations : Built up commit by commit: the "image = first frame of the video" rule, fixed scene prompts (1 · 3 · ending), positive instead of negative phrasing, and wording adjusted for safety filters',
      "TTS debugging : One voice would add a two-hour ad-lib. I reproduced it through combinations of the stability value and sentence-ending punctuation, then fixed it",
      "Adding video types : A dispatch structure with separate storyboard / image / video handler files per type added the proposal (Apr 2026) and children's birthday (Sep 2026) lines without touching the wedding code",
    ],
  },
  {
    title: "📍Tech Stack",
    list: [
      "Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 · Vercel",
      "Supabase (Postgres · RLS · orders/scenes state model), AWS S3 (presigned PUT · cache control)",
      "Google Gemini (storyboard · image generation · appearance translation), ElevenLabs (eleven_v3 · Voice Design), Kling via PiAPI → Grok Imagine (image-to-video)",
      "n8n (Docker · ngrok) for pipeline v1, Telegram Bot · Google Drive / Sheets / Forms · Notion (early operations tools)",
      "Overnight batch work and refactoring with Claude Code (run from an OVERNIGHT_REPORT)",
    ],
  },
  {
    title: "📍My Contribution",
    list: [
      "Run entirely by me: planning, branding, pipeline design, admin development, customer support and video delivery (100%)",
      "Turned the experience of making my own pre-ceremony wedding video into a product → launched Apr 2026, with 46 paid deliveries and ₩7,960,000 in revenue as of late Dec 2026",
      "Sales channels : Instagram and YouTube, with traffic per channel tallied from the source field in the customer form",
    ],
  },
];
