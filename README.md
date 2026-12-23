<div align="center">

<img src="assets/readme/hero.svg" alt="Sanjay K P, student developer from Kasaragod, Kerala. I build to learn, and learn to build better." width="100%">

<p>
  <a href="#about"><b>About</b></a> &nbsp;·&nbsp;
  <a href="#featured-projects"><b>Projects</b></a> &nbsp;·&nbsp;
  <a href="#stack"><b>Stack</b></a> &nbsp;·&nbsp;
  <a href="#leadership-and-community"><b>Community</b></a> &nbsp;·&nbsp;
  <a href="#experience-and-learning"><b>Learning</b></a> &nbsp;·&nbsp;
  <a href="#how-i-build"><b>How I build</b></a> &nbsp;·&nbsp;
  <a href="#say-hello"><b>Contact</b></a>
</p>

<p>
  <a href="https://github.com/sanjay-sanju-03">GitHub</a> &nbsp;/&nbsp;
  <a href="https://linkedin.com/in/sanjaykp03/">LinkedIn</a> &nbsp;/&nbsp;
  <a href="mailto:sanjutechzzz@gmail.com">Email</a> &nbsp;/&nbsp;
  <a href="https://hackerrank.com/sanjutechzzz">HackerRank</a>
</p>

</div>

<br>

## About

I'm a B.Tech Information Technology student at LBS College of Engineering in Kasaragod, Kerala. I learn fastest when I'm building something a person could actually use, so most of my projects start as a small, practical question. Could a local bus timetable be easier to read? Could an emergency tool check that a shelter works for a wheelchair user, and not only that it has space?

I'm drawn to AI, full-stack web development and IoT, and most of all to the places where they meet real people. I care about how a product feels to use as much as how it works underneath. That is why you'll find Malayalam interfaces, accessibility checks and "what happens when the data is missing?" decisions throughout my work.

I'm the Student Lead at IEDC, my college's Innovation and Entrepreneurship Development Cell. It keeps me close to events, teams and the first steps of other students' ideas, which I enjoy as much as writing code.

I'm still a student, and I'm learning in public. I use AI tools such as Codex and Kiro while I build, and I try to understand what they produce before I ship it. I like to collaborate, swap notes and be corrected by people who know more than I do.

<br>

## Featured projects

Seven projects I built, each with the problem it tackles, what is inside and what I did. Every live demo linked here responded when I checked it.

<br>

### 01 &nbsp; 64: Your Year in Chess

*Type a Chess.com username and get your year as a story.*

<a href="https://chesswrapped-chi.vercel.app"><img src="assets/readme/project-64.jpg" alt="Landing page of 64, a chess recap app with the headline Your year. Your moves. Your story. and a 3D chessboard." width="100%"></a>

| | |
|---|---|
| **Problem** | Chess.com publishes years of your games, but you never see your own year as a story. |
| **What makes it interesting** | A tap-through "Wrapped" story of up to 12 chapters plus an analytics lab with ratings, openings, rivals and endings. The data is validated at every step, and the app says so when Chess.com is down instead of claiming you had no games. |
| **Built** | Game replay on a custom board, share cards rendered in the browser, a 3D hero with a static fallback, and a small chess arcade with mate-in-one puzzles and a knight quest. Rate limiting and a content security policy protect the data endpoint. |
| **Stack** | `Next.js 16` `React 19` `TypeScript` `Tailwind CSS` `Three.js` `Zod` `Vitest` |
| **My contribution** | Sole author. 14 of the 17 commits are mine; the other 3 are Vercel's bot. |
| **Status** | Live. The README lists what is not built yet, such as engine analysis and public share links. Not affiliated with Chess.com. |

[Live demo](https://chesswrapped-chi.vercel.app) &nbsp;·&nbsp; [Source](https://github.com/sanjay-sanju-03/64-year-in-chess)

<br>

### 02 &nbsp; SAHAYA

*Before we send help, make sure it can actually help.*

<a href="https://sahaya-sigma.vercel.app"><img src="assets/readme/project-sahaya.jpg" alt="SAHAYA landing page: Calm under pressure. Precise when it matters. AI understands, rules verify, humans decide." width="100%"></a>

| | |
|---|---|
| **Problem** | In an emergency, "a shelter is available" does not mean it is usable. Stairs can rule out a wheelchair user, and many tools treat missing data as if it were safe. |
| **What makes it interesting** | AI understands, rules verify, humans decide. An AI step turns a Malayalam or English report into structured needs. A deterministic engine then returns SAFE, UNKNOWN, BLOCKED or NOT APPLICABLE with the evidence behind each result. Stale or unverified data counts as UNKNOWN, never as safe. |
| **Built** | Voice and text intake, human review of the extracted requirements, QR resource passports, an operations map, accessibility-aware capacity checks and an audit trail of every decision. |
| **Stack** | `Next.js` `React` `TypeScript` `FastAPI` `Python` `Pydantic` `Supabase (PostgreSQL)` `OpenAI APIs` `MapLibre` |
| **My contribution** | Sole author in the commit history (15 commits), built for a hackathon. The README notes that I used Codex and OpenAI as development collaborators. |
| **Status** | Live demo and API. It is a decision-support prototype with synthetic data and never dispatches anyone. |

[Live demo](https://sahaya-sigma.vercel.app) &nbsp;·&nbsp; [Demo video](https://drive.google.com/file/d/1XPAWHWl1wKnA6Ab6MJS56uqPr9TCaQeq/view?usp=sharing) &nbsp;·&nbsp; [Source](https://github.com/sanjay-sanju-03/SAHAYA)

<br>

### 03 &nbsp; AstraVue

*See more in every image.*

<a href="https://astra-vue.vercel.app"><img src="assets/readme/project-astravue.jpg" alt="AstraVue landing page: Understand the story inside every image, with options to start with an image or browse NASA imagery." width="100%"></a>

| | |
|---|---|
| **Problem** | NASA and Earth-observation images are striking, but it is hard to know what you are looking at without expert context. |
| **What makes it interesting** | Pick a NASA image or upload your own. A vision model finds 3 to 6 visible features, draws them as interactive boxes on the image and explains the scene in plain language. NASA source details are kept, and the app states that boxes are approximate and the results are not scientific measurement. |
| **Built** | NASA Image and Video Library search, schema-validated model output, colour-coded labels and download of the annotated image as a PNG. Uploads are processed in memory. |
| **Stack** | `Next.js` `React` `TypeScript` `Tailwind CSS` `OpenAI Vision API` `NASA Image and Video Library API` `Zod` |
| **My contribution** | Sole author (10 commits). The README credits the NASA Space Apps Challenge and µLearn. |
| **Status** | Live prototype. |

[Live demo](https://astra-vue.vercel.app) &nbsp;·&nbsp; [Source](https://github.com/sanjay-sanju-03/AstraVue)

<br>

<details>
<summary><b>04 &nbsp; PYROTRACE</b> &nbsp;·&nbsp; Kerala fire data across changing satellite sensors</summary>

<br>

<a href="https://pyrotrace.vercel.app"><img src="assets/readme/project-pyrotrace.jpg" alt="PYROTRACE overview: One Earth. Four Sensors. A more honest fire record. Dark mission-control dashboard for Kerala fire data." width="100%"></a>

| | |
|---|---|
| **Problem** | Fire detections come from different satellite sensors (MODIS and VIIRS), and their counts are not directly comparable. |
| **What makes it interesting** | A "Sensor Truth Lab" that puts detections on a 0.05° grid, calibrates one sensor against the other with a ratio of medians and flags unusual months with a robust median and MAD score. It shows empty states instead of made-up numbers and spells out the method and limits. |
| **Stack** | `React 18` `TypeScript` `Vite` `Tailwind CSS` `Recharts` `Leaflet` |
| **My contribution** | Sole author (single commit). Built for NASA Space Apps Challenge 2026, challenge CH-09, according to the README. |
| **Status** | Prototype. The live demo runs on a small sample of 25 detections, and the README says the full NASA FIRMS dataset still has to be added. |

[Live demo](https://pyrotrace.vercel.app) &nbsp;·&nbsp; [Source](https://github.com/sanjay-sanju-03/PYROTRACE)

</details>

<details>
<summary><b>05 &nbsp; Kambar-Connect</b> &nbsp;·&nbsp; A bilingual bus guide for Kasaragod</summary>

<br>

<a href="https://kambar-connect.vercel.app"><img src="assets/readme/project-kambar.jpg" alt="Kambar-Connect home screen showing the next scheduled buses in both directions between New Bus Stand and Kambar." width="100%"></a>

| | |
|---|---|
| **Problem** | Finding the next private bus between New Bus Stand (Kasaragod) and Kambar means asking around or reading a long timetable. |
| **What makes it interesting** | It shows the next bus in both directions against a live clock, with countdown badges, search and time filters, and an English and Malayalam toggle. It falls back to a bundled schedule if the server is unreachable. |
| **Built** | A full timetable of 28 outbound and 27 inbound services, a protected admin page for updating times (hashed passwords, HTTP-only cookie sessions) and an API endpoint for timetable corrections. |
| **Stack** | `React 18` `Vite` `Express` `MongoDB` `Node.js` `Vercel` |
| **My contribution** | Sole author (9 commits). |
| **Status** | Live. It is a community timetable, not live GPS tracking, so times are approximate. |

[Live demo](https://kambar-connect.vercel.app) &nbsp;·&nbsp; [Source](https://github.com/sanjay-sanju-03/Kambar-Connect)

</details>

<details>
<summary><b>06 &nbsp; PhantomDOM-lite</b> &nbsp;·&nbsp; Spot accessibility issues and dark patterns in a page</summary>

<br>

<a href="https://phantomdom-lite-eight.vercel.app"><img src="assets/readme/project-phantomdom.jpg" alt="PhantomDOM-lite: a sanitized preview of a sample checkout page with a Spirit Vision toggle and an empty findings panel." width="100%"></a>

| | |
|---|---|
| **Problem** | Accessibility barriers and manipulative interface patterns are easy to miss when you only read a page's markup. |
| **What makes it interesting** | Switch on "Spirit Vision" and the tool outlines problem elements in a sanitized preview and lists each finding in plain language. It can export the findings as a Markdown requirements file that feeds a Kiro spec. It runs entirely in the browser, and untrusted HTML is sanitized and sandboxed before it is scanned. |
| **Built** | axe-core scanning in a separate hidden frame, custom keyboard and dark-pattern checks, and a Haunt Meter that is clearly labelled as a count and not a compliance score. The README reports 770 tests across 30 files when it was written. |
| **Stack** | `React` `TypeScript` `Vite` `axe-core` `DOMPurify` `Vitest` `fast-check` |
| **My contribution** | Sole author (12 commits), built with Kiro. The repo includes its specs and steering files. |
| **Status** | Working prototype. The README is upfront that dark-pattern results are heuristics and that automated checks are not a full audit. |

[Live demo](https://phantomdom-lite-eight.vercel.app) &nbsp;·&nbsp; [Source](https://github.com/sanjay-sanju-03/phantomdom-lite)

</details>

<details>
<summary><b>07 &nbsp; Koode AI</b> &nbsp;·&nbsp; A Malayalam-first helper for notices and forms</summary>

<br>

| | |
|---|---|
| **Problem** | Official notices and application forms are hard to read, especially for people who rely on a screen reader or prefer Malayalam. |
| **What makes it interesting** | Upload a notice or a form. For notices it writes a plain-language explanation. For forms it finds the fields and asks one question at a time, then repeats each answer back for confirmation before saving. It never submits anything to a government portal. |
| **Built** | Voice and keyboard use, a swappable speech layer, a Malayalam text-cleaning step for speech output, and a document provider that can switch between OpenAI and Gemini. |
| **Stack** | `Next.js` `React` `TypeScript` `FastAPI` `Pydantic` `OpenAI` `Gemini` |
| **My part** | Repository owner. I set up the Vercel frontend and Render backend deployment. |
| **Status** | Hackathon prototype, not an official government service. |

[Live demo](https://team-koode.vercel.app) &nbsp;·&nbsp; [Source](https://github.com/sanjay-sanju-03/Koode-AI)

</details>

<br>

More to explore on [my repositories page](https://github.com/sanjay-sanju-03?tab=repositories): [MindMate](https://github.com/sanjay-sanju-03/MindMate), a mental wellness app with mood tracking and journaling; [SkillBridge+](https://github.com/sanjay-sanju-03/SkillBridge), a student opportunities platform; and small machine learning experiments such as [nlp-classification](https://github.com/sanjay-sanju-03/nlp-classification), [ensemble-cnn-fashionmnist](https://github.com/sanjay-sanju-03/ensemble-cnn-fashionmnist) and [YOLO](https://github.com/sanjay-sanju-03/YOLO).

<br>

## Stack

Tools I have used in the public projects above.

<img src="assets/readme/stack.svg" alt="Languages: Python, JavaScript, TypeScript, SQL. Frontend: React, Next.js, Vite, HTML, CSS, Tailwind CSS, Three.js. Backend: FastAPI, Node.js, Express. AI and data: OpenAI APIs, scikit-learn, NumPy, Pandas, Matplotlib, Seaborn, YOLO. Databases: MongoDB, Supabase (PostgreSQL), SQLite. Tools and hosting: Git, GitHub, Vercel, Render, Vitest." width="100%">

<br>

## Leadership and community

Building is only part of it. I also like making space for other people to build.

| | | |
|---|---|---|
| **Student Lead** | IEDC, LBS College of Engineering | Student Lead of the college's Innovation and Entrepreneurship Development Cell. |
| **Code contributor** | [IEDC LBSCEK ecosystem](https://github.com/iedclbscek/iedc-ecosystem) | I contributed to the cell's public website and admin portal through pull requests: first-year and second-year representative application flows, an admin switch to close applications, unified event forms with banner upload, and a WhatsApp link in the registration flow. [Live site](https://iedclbscek.in) |
| **Volunteer** | Huddle Global 2025, Kerala Startup Mission | Volunteered at the event. |
| **Organiser and volunteer** | College and community events | Helped run events, which taught me a lot about coordination and listening. |
| **Participant** | Hackathons and innovation communities | Joined technical communities, hackathons and innovation initiatives to learn from people building different things. |

<br>

## Experience and learning

This section separates what I did from what I won. I haven't claimed any awards.

| Type | What | Notes |
|---|---|---|
| **Internship** | YuvaIntern AI Pioneers, Machine Learning Internship | Hands-on machine learning practice. |
| **Participation** | NASA Space Apps Challenge 2026 | Built [PYROTRACE](https://github.com/sanjay-sanju-03/PYROTRACE) for challenge CH-09. [AstraVue](https://github.com/sanjay-sanju-03/AstraVue) also credits the challenge. |
| **Participation** | Hackathons and buildathons | [SAHAYA](https://github.com/sanjay-sanju-03/SAHAYA) and [Koode AI](https://github.com/sanjay-sanju-03/Koode-AI) were built as hackathon projects. |
| **Learning** | Self-directed | Frontend bootcamp exercises, machine learning notebooks and computer vision experiments, all in my public repositories. |

<br>

## How I build

<img src="assets/readme/workflow.svg" alt="My process: Idea, Understand the problem, Explore, Design, Build, Test, Improve, Share. Feedback loops back to the next idea." width="100%">

- **Build to learn.** A project is the fastest way I know to find out what I don't understand yet.
- **Start with a real problem.** A bus timetable, an emergency shelter, a government form. If a real person would hit the problem, it is worth solving.
- **Be honest about uncertainty.** SAHAYA treats missing data as unknown, PYROTRACE shows empty states, and PhantomDOM says what its checks can't prove.
- **Care about the user experience.** Language, accessibility and clarity are part of the feature, not a polish step.
- **Improve through feedback.** Ship something small, listen, fix it.
- **Share what I learn.** Write the README, record the demo, help the next person.

<br>

## GitHub activity

<img src="assets/readme/activity.svg" alt="GitHub contribution calendar for the last year. Each square is a day; brighter cyan means more contributions." width="100%">

<sub>Public contributions only. The graphic is rebuilt daily by a small GitHub Action from my public contribution data. See the <a href="https://github.com/sanjay-sanju-03">live profile</a> for the official graph.</sub>

<br>

## Currently exploring

- Building practical, AI-powered applications that stay honest about what they don't know
- AI agents and how to evaluate them
- Better software architecture and cleaner project structure
- Modern frontend engineering and motion that helps instead of distracts
- Human-centred product design and accessibility
- IoT and hardware projects
- Open-source collaboration

<br>

## Say hello

If you're working on something interesting, I'd like to hear about it. I'm happy to talk about ideas, collaborate on projects, swap what we've learned, or team up for a hackathon or community event.

<div align="center">

<br>

<a href="mailto:sanjutechzzz@gmail.com"><b>sanjutechzzz@gmail.com</b></a>

<p>
  <a href="https://github.com/sanjay-sanju-03">GitHub</a> &nbsp;/&nbsp;
  <a href="https://linkedin.com/in/sanjaykp03/">LinkedIn</a> &nbsp;/&nbsp;
  <a href="https://hackerrank.com/sanjutechzzz">HackerRank</a>
</p>

<sub>Kasaragod, Kerala, India &nbsp;·&nbsp; Thanks for stopping by.</sub>

</div>
