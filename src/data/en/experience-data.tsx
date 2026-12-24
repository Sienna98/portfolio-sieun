import type { ExperienceCompany } from "../experience-data";

// ../experience-data.tsx 의 영문판. 내용을 고칠 때는 두 파일을 함께 수정한다.
export const ExperienceListEn: ExperienceCompany[] = [
  {
    title: "Purple I/O",
    date: "Feb 2023 - Present",
    team: "Project Development / Front-end",
    overview: [
      { value: "533", label: "Merged MRs (2023 - 2026)" },
      { value: "7", label: "Projects & squads\n(2023 - 2026 total)" },
      { value: "6 squads", label: "Using my AI workflow" },
      { value: "1st place", label: "Company AX award, Apr 2026" },
    ],
    contents: [
      {
        title: "AI Development Workflow Automation — KOP-Workflow",
        date: "Feb 2026 - Present",
        role: "Claude Code plugin · Lead developer · Adopted by 6 squads",
        summary:
          "Condensed 17 repetitive steps across Jira, GitLab, Slack and ArgoCD into 3 commands, then extended it with Night mode: one /watch before leaving work processes the easy issues unattended overnight",
        stats: [
          {
            value: "80%",
            label: "Less non-coding work per task",
            note: "60 min → 10-15 min",
          },
          {
            value: "864 hours",
            label: "Saved per year (8 front-office developers)",
          },
          {
            value: "14 of 21",
            label: "Night mode runs completed unattended",
            note: "Measured over 3 weeks · 5 passed QA",
          },
          {
            value: "~22 people",
            label: "Users across 6 squads",
            note: "30+ releases",
          },
        ],
        badges: [
          "1st place, company AX Project Awards (Apr 2026)",
          "Submitted for the AX Dream Team Award (Nov 2026)",
          "Presented at tech talk & town hall",
        ],
        highlights: [
          "Command chain : /setup → /analyze → /build → /done · 14-step self-review (parallel sub-agents) · review-bot comments sorted into 3 categories",
          "Night mode : Grades difficulty from 1 to 5 → takes only grades 1 and 2 through MR, staging and code review request overnight. When unsure, it posts an A/B question and resumes once answered",
          "Asana → Jira migration : Abstracted tracker calls into 13 operations, so every squad moved over on the same day",
          "Core plugin + team packs : Front Office → Vertical → Back Office → PO/PIMS → WMS",
        ],
        links: [{ label: "Details · Projects › KOP Workflow", href: "/KopWorkflow" }],
        images: [
          {
            src: "/images/kop-workflow-night-2.png",
            alt: "KOP-Workflow Night mode — what a single /watch does overnight",
            width: 700,
            height: 380,
          },
        ],
        skills: [
          "Claude Code (Plugin / Command / Skill / Sub-agent)",
          "Jira · Asana API",
          "GitLab CLI & API",
          "Slack Bot",
          "ArgoCD",
          "Google Workspace CLI",
          "Python",
          "Playwright",
          "git worktree",
        ],
      },
      {
        title: "Search & Discovery Squad (KOLON MALL operations / redesign)",
        date: "May 2025 - Present",
        role: "Product detail · Sale · Brand pages · Bottom tab bar",
        summary:
          "Delivered three major redesigns in the areas where discovery turns into purchase, alongside day-to-day operations. Since 2026, setup → development → review → deployment → QA all run through KOP-Workflow",
        stats: [
          {
            value: "398",
            label: "Merged MRs",
            note: "Jan 2025 - Oct 2026 · web 274 / api 59 / cms 65",
          },
          {
            value: "238 commits",
            label: "On the Sale redesign alone",
            note: "GNB + 6 sections · web + CMS",
          },
          {
            value: "3",
            label: "Major redesigns delivered",
            note: "Product detail · Sale · Double tab bar",
          },
        ],
        highlights: [
          "Product detail redesign · Nov 2025 - Mar 2026 : Full redesign plus a move from app webviews to an SPA, with prefetched color data removing repeat queries",
          "Sale redesign · Apr - Jun 2026 : Designed and built the Sale GNB and 6 sections, including time deals, featured brands and AI-curated promotions, on both front end and CMS",
          "Double tab bar + top button · Jul - Aug 2026 : Audited scattered top buttons → one shared component, and adapted to the React Native tab bar migration",
          "Operations & quality : Mixpanel event scheme, Playwright E2E guide, and CMS extensions (lookbook catalog, magazine text and more)",
        ],
        issues: [
          {
            title: "500 error and endless retry failures when tapping the app toolbar quickly",
            problem:
              "Switching quickly between bottom toolbar tabs in the app led to an error page, and retrying kept failing. It could not be reproduced in a browser.",
            solution:
              "The app bridge object had been injected, but a TypeError was thrown in the instant before its UI submodule initialized. I guarded the full access path with optional chaining and changed the retry button from reset() to a full reload, which also clears the Apollo / React-Query singleton caches.",
          },
          {
            title: "Slow product detail entry in the app",
            problem:
              "Every move to a product detail page opened a new webview, and every color selection triggered another query.",
            solution:
              "Validated an SPA approach with a PoC, then shipped it to production. Prefetching per-color details into the Apollo cache removed the repeat queries when switching options.",
          },
          {
            title: "Panda CSS mobile styles missing from HMR",
            problem:
              "Edits to mobile-only styles were intermittently not applied on the dev server, so each teammate worked around it by restarting.",
            solution:
              "Identified a race condition between Panda codegen and the PostCSS watcher, documented it with reproduction steps for the team, and fixed the execution order.",
          },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js App Router",
          "Panda CSS",
          "Apollo / GraphQL",
          "react-query",
          "Playwright",
          "Mixpanel",
          "Claude Code",
        ],
      },
      {
        title: "Display Squad (operations)",
        date: "Oct 2024 - Apr 2025",
        role: "KOLON MALL display area operations · UI/UX redesign",
        summary:
          "Redesigned the mobile home and brand pages from a content-first to a product-first UI, and verified the before and after with Mixpanel data",
        stats: [
          {
            value: "7.8 → 12.0%",
            label: "Main content click-through rate",
          },
          {
            value: "23.4 → 18.0%",
            label: "Immediate tab bar exits (reduced)",
          },
          {
            value: "25 → 31%",
            label: "Brand page to product conversion",
          },
        ],
        highlights: [
          "Mobile home redesign : Reduced the main banner to surface the content below it, and built new banner components",
          "Full mobile brand page redesign : Sales panel + categories for in-house brands, Instagram-style UI for partner brands. CMS fields were also reorganized by brand type",
          "Integrated Mixpanel to capture behavioral data such as dwell time and click-through rate",
        ],
        issues: [
          {
            title: "Font size flicker depending on brand name length",
            problem:
              "Long brand names had to shrink to fit the header, but measuring the width after render meant large text flashed before getting smaller.",
            solution:
              "Since names are always in English, I recorded the width of each letter in a map, estimated the text width up front, and applied the smaller font before render.",
          },
        ],
        images: [
          { src: "/images/brand.webp", alt: "KOLON MALL brand page", width: 700, height: 350 },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js App Router",
          "Panda CSS",
          "react-hook-form",
          "react-query",
          "Storybook",
        ],
      },
      {
        title: "BX Project (full KOLON MALL renewal)",
        date: "Jan 2024 - Sep 2024",
        role: "New build on Next.js 14 App Router",
        summary:
          "A full renewal of KOLON MALL, weighing the trade-offs of CSR, SSR and RSC to choose the best rendering method for each screen",
        stats: [
          { value: "20%", label: "Faster page loads than before the renewal" },
          { value: "3 posts", label: "On App Router & rendering strategy" },
          { value: "E2E", label: "Guest checkout tests + guide" },
        ],
        highlights: [
          "Designed and built the authentication flows: login, ID recovery, password change and sign-up",
          "Made the delivery tracking popup behave identically on web, mobile web and app",
          "Built an infinite-scroll raffle status page, and wrote utility unit tests and an E2E testing guide",
        ],
        issues: [
          {
            title: "Privacy policies piling up with every revision",
            problem:
              "Policy texts were hardcoded files, so every revision needed a new route, and the full text of all versions loaded even though users view one date at a time.",
            solution:
              "Mapped a directory per date with Dynamic Routes and loaded only the selected policy on demand with Dynamic Import. Added a loading UI.",
            link: {
              label: "Blog (Korean)",
              href: "https://velog.io/@tldms0827/NextJS-dynamic-import-%EC%82%AC%EC%9A%A9%ED%95%B4%EB%B3%B4%EA%B8%B0",
            },
          },
          {
            title: "useContext error only on sub pages",
            problem:
              "Logic that styled the header from the CMS transparent-header value via context worked on the main page but threw a context error on sub pages.",
            solution:
              "Only the main layout was wrapped in the Provider. I added a Provider higher up, shared by both main and sub pages.",
            link: {
              label: "Blog (Korean)",
              href: "https://velog.io/@tldms0827/%EC%8B%A4%EB%AC%B4%EC%97%90%EC%84%9C-%EB%B0%9C%EA%B2%AC%ED%95%9C-useContext-%EA%B8%B0%EC%8A%B9%EC%A0%84%EA%B2%B0",
            },
          },
        ],
        links: [
          {
            label: "App Router with Next.js 13 (Korean)",
            href: "https://velog.io/@tldms0827/App-Router-with-Next.js-13",
            external: true,
          },
          {
            label: "Understanding CSR · SSR · RSC (Korean)",
            href: "https://velog.io/@tldms0827/Next.jsCSRSSRRSC-%EC%95%8C%EC%95%84%EB%B3%B4%EA%B8%B0",
            external: true,
          },
        ],
        images: [
          { src: "/images/kolonmall.png", alt: "KOLON MALL", width: 700, height: 350 },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js App Router",
          "Panda CSS",
          "react-hook-form",
          "react-query",
          "vitest",
          "Playwright",
          "Storybook",
        ],
      },
      {
        title: "KOLON MALL My Page Migration",
        date: "Nov 2023 - Dec 2023",
        role: "HBS (Java) → React + TypeScript migration",
        stats: [
          { value: "50%", label: "Less maintenance time" },
          { value: "zustand", label: "Shared page state design" },
        ],
        highlights: [
          "Popups to edit, add and delete delivery addresses, and address changes after ordering but before shipping",
        ],
        skills: ["React", "TypeScript", "Next.js", "Styled-Components", "zustand"],
      },
      {
        title: "Vertical E-commerce Sites (operations / build)",
        date: "Jul 2023 - Oct 2023",
        role: "Renewals and new components for 4 brand sites",
        stats: [
          {
            value: "4 sites",
            label: "24/7 series · BY SERIES · The Cart Golf · KOLON SPORT",
          },
          { value: "Two 3.0 renewals", label: "BY SERIES · The Cart Golf" },
          { value: "1 postmortem", label: "Shared internally → better test process" },
        ],
        highlights: [
          "24/7 series : Short-form component with autoplaying video on a customized Swiper, plus CMS maintenance features",
          "BY SERIES 3.0 : Removed the Crema review library → adopted our in-house PIMS review system",
          "The Cart Golf 3.0 : Renewed the product list, sidebar and GNB, and wrote screen specs and a CMS manual",
          "KOLON SPORT online repair center : 50th anniversary logo intro motion, short-form video and review slides",
        ],
        issues: [
          {
            title: "Uploading large high-resolution videos",
            problem:
              "The videos we were given were so large that upload time and server cost became a problem, and lowering the quality was not an option.",
            solution:
              "Proposed uploading to YouTube and playing in an iframe popup instead of using our server, and adapted the existing video component. Quality was kept and server cost reduced.",
          },
          {
            title: "Next slide missing in a looping slider",
            problem: "With loop enabled on the customized Swiper short-form, the next slide appeared empty.",
            solution: "Used loopedSlides to pre-clone some slides for a seamless infinite loop.",
          },
          {
            title: "Developer testing that missed an edge case (incident)",
            problem:
              "A slider showing 4 items per page was tested only with 5 or more items, so after deployment the null handling failed when there was just one page.",
            solution:
              "Matched the error time against recently added components to find the cause → removed it from production → reproduced it under the same conditions on staging. Shared a postmortem internally and made listing edge cases a required step before testing.",
          },
        ],
        links: [
          {
            label: "KOLON SPORT Repair Center",
            href: "https://www.kolonsport.com/Rebirth",
            external: true,
          },
          {
            label: "Repair Center intro",
            href: "https://www.kolonsport.com/Repair/Intro",
            external: true,
          },
        ],
        images: [
          { src: "/images/vertical.png", alt: "Vertical e-commerce sites", width: 670, height: 350 },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js",
          "Styled-Components",
          "Storybook",
          "Framer-motion",
        ],
      },
      {
        title: "In-house Seat Booking System Hackathon",
        date: "May 2023",
        role: "Gather Town-style booking for desks, meeting rooms and massage chairs",
        summary:
          "As the company grew, finding and booking a free desk became a hassle. In a hackathon, we built a system that visualizes the office floor plan like Gather Town so people can book a seat right on the map",
        stats: [
          { value: "2nd of 7", label: "Hackathon ranking" },
          { value: "1st, popular vote", label: "Creativity · practicality" },
        ],
        highlights: [
          "Built one-click booking on the office floor plan for desks, meeting rooms and massage chairs, plus a message board",
          "Owned the front end and a UI/UX that first-time users can book with right away",
          "Placed 2nd of 7 teams and won the popular vote, recognized for both creativity and practicality",
        ],
        links: [
          {
            label: "Purple I/O hackathon article (Korean)",
            href: "https://yozm.wishket.com/magazine/detail/2490/",
            external: true,
          },
        ],
        images: [
          { src: "/images/purple-place-1.webp", alt: "Purple Place", width: 620, height: 350 },
        ],
        skills: ["React", "TypeScript", "Next.js", "Styled-Components"],
      },
      {
        title: "Cake, a Swedish Electric Motorbike Brand",
        date: "Feb 2023 - Apr 2023",
        role: "Website for the brand's first launch in Korea · Test ride booking",
        highlights: [
          "Built interactive motion including the main parallax and bike slider",
          "Developed the test ride booking flow",
        ],
        issues: [
          {
            title: "Wrong activeIndex with loop and two custom paginations",
            problem: "With loop enabled, activeIndex did not match the actual slide.",
            solution: "Switched to realIndex, which is designed for loops.",
          },
        ],
        skills: ["React", "TypeScript", "Next.js", "Styled-Components", "Framer-motion"],
      },
    ],
  },
  {
    title: "Abbey Road Communications",
    date: "Sep 2021 - Feb 2023",
    team: "Development / Web Publisher",
    contents: [
      {
        title: "Hyundai Card Web / Mobile Web / App Operations",
        date: "Jan 2022 - Jan 2023",
        highlights: [
          "Maintained key components including the main banner, GNB, card list and sidebar",
          "Added, edited and closed events through the CMS, and handled cross-device compatibility for app markup",
        ],
        skills: ["HTML", "SCSS", "jQuery"],
      },
      {
        title: "BC Card ARS Mobile Web",
        date: "Sep 2021 - Dec 2021",
        highlights: [
          "Built a responsive mobile web for the 'visual ARS' that opens when customers call support",
          "Semantic markup with web accessibility in mind",
        ],
        skills: ["HTML", "CSS", "jQuery"],
      },
    ],
  },
  {
    title: "NS System",
    date: "Feb 2021 - Aug 2021",
    team: "Development / Web Publisher",
    contents: [
      {
        title: "Company Web / Mobile Markup · Online Store Operations · Web Design",
        date: "Feb 2021 - Aug 2021",
        highlights: [
          "Design and markup for the company's project showcase site and a new app",
          "Markup for a Cafe24 online store, and brand visuals such as logos and banners",
        ],
        images: [
          { src: "/images/ns-system.png", alt: "NS System", width: 850, height: 250 },
        ],
        skills: ["HTML", "CSS", "jQuery", "Cafe24", "Bootstrap", "Photoshop", "Illustrator", "Adobe XD"],
      },
    ],
  },
];
