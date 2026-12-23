// Builds assets/readme/activity.svg from the public GitHub contribution calendar.
// No dependencies. Needs Node 18+ and a token (GITHUB_TOKEN) with default read access.
//
//   GITHUB_TOKEN=... node scripts/build-activity.mjs
//
// For offline testing, set CALENDAR_JSON to a file with the same shape as the
// GraphQL `contributionCalendar` object.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LOGIN = process.env.GH_LOGIN || "sanjay-sanju-03";
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "../assets/readme/activity.svg");

const QUERY = `query($login:String!){
  user(login:$login){
    contributionsCollection{
      contributionCalendar{
        totalContributions
        weeks{ contributionDays{ date contributionCount contributionLevel } }
      }
    }
  }
}`;

async function loadCalendar() {
  if (process.env.CALENDAR_JSON) {
    return JSON.parse(await readFile(process.env.CALENDAR_JSON, "utf8"));
  }
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("Set GITHUB_TOKEN (or CALENDAR_JSON for offline use).");
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables: { login: LOGIN } }),
  });
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data.user.contributionsCollection.contributionCalendar;
}

const COLORS = {
  NONE: "#18213a",
  FIRST_QUARTILE: "#1d4b63",
  SECOND_QUARTILE: "#2a86a3",
  THIRD_QUARTILE: "#46bedb",
  FOURTH_QUARTILE: "#63E6FF",
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function render(cal) {
  const cell = 15, gap = 4, step = cell + gap;
  const left = 44, top = 64;
  const weeks = cal.weeks;
  const width = left + weeks.length * step + 36;
  const height = top + 7 * step + 62;

  let cells = "";
  let months = "";
  let lastMonth = -1;
  weeks.forEach((w, i) => {
    const first = w.contributionDays[0];
    if (first) {
      const m = Number(first.date.slice(5, 7)) - 1;
      if (m !== lastMonth && Number(first.date.slice(8, 10)) <= 14) {
        months += `<text x="${left + i * step}" y="${top - 12}" class="m">${MONTHS[m]}</text>`;
        lastMonth = m;
      }
    }
    w.contributionDays.forEach((d, row) => {
      const n = d.contributionCount;
      const label = typeof n === "number" ? `${n} contribution${n === 1 ? "" : "s"} on ${d.date}` : d.date;
      cells += `<rect x="${left + i * step}" y="${top + row * step}" width="${cell}" height="${cell}" rx="3" fill="${COLORS[d.contributionLevel] || COLORS.NONE}"><title>${label}</title></rect>`;
    });
  });

  const days = ["Mon", "Wed", "Fri"].map((t, k) => `<text x="${left - 10}" y="${top + (k * 2 + 1) * step + 12}" text-anchor="end" class="m">${t}</text>`).join("");
  const legendX = width - 36 - 5 * step - 80;
  const legend = [`<text x="${legendX}" y="${height - 24}" class="m" text-anchor="end">Less</text>`]
    .concat(Object.values(COLORS).map((c, k) => `<rect x="${legendX + 10 + k * step}" y="${height - 36}" width="${cell}" height="${cell}" rx="3" fill="${c}"/>`))
    .concat(`<text x="${legendX + 16 + 5 * step}" y="${height - 24}" class="m">More</text>`)
    .join("");

  const total = typeof cal.totalContributions === "number" ? `${cal.totalContributions} public contributions in the last year` : "Public contributions in the last year";
  const updated = new Date().toISOString().slice(0, 10);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="t d">
<title id="t">GitHub contribution calendar</title>
<desc id="d">${total}. Each square is one day; brighter cyan means more contributions.</desc>
<style>
.h{font:600 17px 'Segoe UI',Inter,Helvetica,Arial,sans-serif;fill:#F5F7FA}
.s{font:13px 'Segoe UI',Inter,Helvetica,Arial,sans-serif;fill:#929BAA}
.m{font:12px 'Segoe UI',Inter,Helvetica,Arial,sans-serif;fill:#929BAA}
</style>
<rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="16" fill="#101725" stroke="#1d2740"/>
<text x="${left}" y="30" class="h">Contribution calendar</text>
<text x="${width - 36}" y="30" class="s" text-anchor="end">${total}</text>
${months}${days}${cells}${legend}
<text x="${left}" y="${height - 24}" class="m">Updated ${updated}</text>
</svg>
`;
}

const calendar = await loadCalendar();
await mkdir(dirname(OUT), { recursive: true });
await writeFile(OUT, render(calendar), "utf8");
console.log(`Wrote ${OUT}`);
