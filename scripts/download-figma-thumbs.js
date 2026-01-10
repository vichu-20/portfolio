/*
Node script to download OpenGraph thumbnails from Figma file pages.

Usage (PowerShell):
  cd C:\Users\Athul\Downloads\portfolio\portfolio
  node .\scripts\download-figma-thumbs.js

Requirements:
- Node 18+ (global fetch available).
- Internet access.

What it does:
- Fetches each Figma URL, parses the page for the og:image meta tag, downloads that image,
  and saves it as PNG under public/projects/<slug>.png

Notes:
- If a Figma file is private or blocked, the script may not find an og:image or the request may be blocked.
- You can edit the `projects` array below to add/remove or change links.
*/

import fs from 'fs';
import path from 'path';

const outDir = path.join(process.cwd(), 'public', 'projects');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const projects = [
  { slug: 'inlined-outfits', url: 'https://www.figma.com/design/KmlWOkLfAaPPtntpHOVGJB/E-Commerce?m=auto&t=kPElFUfJBrDM7UT1-6' },
  { slug: 'english-learning-app', url: 'https://www.figma.com/design/t53udivnrtPXe9L8bwkWyb/learnbuddy?node-id=0-1&t=QPt8SFjvqyoyZp93-1' },
  { slug: 'learnbuddy-landing', url: 'https://www.figma.com/design/t53udivnrtPXe9L8bwkWyb/learnbuddy?node-id=0-1&t=QPt8SFjvqyoyZp93-1' },
  { slug: 'edspir-ai', url: 'https://www.figma.com/design/PJn4d2lSlt43U4vquafmab/edspir?node-id=0-1&t=sDlTCJwM79YbwQxi-1' },
  { slug: 'edspir-grow', url: 'https://www.figma.com/design/PJn4d2lSlt43U4vquafmab/edspir?node-id=0-1&t=sDlTCJwM79YbwQxi-1' },
  { slug: 'ziovy', url: 'https://www.figma.com/design/B0TqVPTKZVp9CxRwOWyqkP/landing-page-new?node-id=0-1&t=LvvpoyPRsPaADVOf-1' },
  { slug: 'ziovy-studio', url: 'https://www.figma.com/design/B0TqVPTKZVp9CxRwOWyqkP/landing-page-new?node-id=0-1&t=LvvpoyPRsPaADVOf-1' },
  { slug: 'ziovy-dashboard', url: 'https://www.figma.com/design/ayYvwUUoz5L6Q3ENQ62kqB/dashboard?m=auto&t=kPElFUfJBrDM7UT1-6' },
  { slug: 'ziovy-widget', url: 'https://www.figma.com/design/WF4ZyvdoLyJmp5ErvqV96L/floating-widget?node-id=0-1&t=u2VYLyK3j5KUk85p-1' },
  { slug: 'german-app', url: 'https://www.figma.com/design/KFAHklLIamFjYqxTJxqdQk/mobile-app?m=auto&t=kPElFUfJBrDM7UT1-6' },
  { slug: 'german-landing', url: 'https://www.figma.com/design/fHohl5GjLNgMOLRPnhP1wh/Skyhigh-landing?m=auto&t=kPElFUfJBrDM7UT1-6' },
  { slug: 'chainarch', url: 'https://www.figma.com/design/1COM4IkVGPh6HA2lzMttXV/Automation?m=auto&t=kPElFUfJBrDM7UT1-6' },
  { slug: 'automation-agency', url: 'https://www.figma.com/design/g0KBObCHgjowIWpmZGfPc5/auto-?m=auto&t=kPElFUfJBrDM7UT1-6' },
];

async function fetchOgImage(pageUrl) {
  console.log(`Fetching page: ${pageUrl}`);
  const res = await fetch(pageUrl, { headers: { 'User-Agent': 'node.js' } });
  if (!res.ok) throw new Error(`Failed to fetch page: ${res.status} ${res.statusText}`);
  const html = await res.text();

  // Try common meta tag patterns for og:image
  const ogMatch = html.match(/<meta[^>]+property=(?:"|')og:image(?:"|')[^>]+content=(?:"|')([^"']+)(?:"|')/i)
    || html.match(/<meta[^>]+content=(?:"|')([^"']+)(?:"')\s+property=(?:"|')og:image(?:"|')/i);

  if (ogMatch && ogMatch[1]) return ogMatch[1];

  // Fallback: look for link rel image_src
  const imgMatch = html.match(/<link[^>]+rel=(?:"|')image_src(?:"|')[^>]+href=(?:"|')([^"']+)(?:"|')/i);
  if (imgMatch && imgMatch[1]) return imgMatch[1];

  throw new Error('og:image not found in page HTML');
}

async function downloadImage(url, destPath) {
  console.log(`Downloading image: ${url}`);
  const res = await fetch(url, { headers: { 'User-Agent': 'node.js' } });
  if (!res.ok) throw new Error(`Failed to fetch image: ${res.status} ${res.statusText}`);
  const arrayBuffer = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  fs.writeFileSync(destPath, buffer);
}

(async () => {
  for (const p of projects) {
    try {
      const og = await fetchOgImage(p.url);
      // Some og:image urls contain query params that break extension detection; force .png
      const outFile = path.join(outDir, `${p.slug}.png`);
      await downloadImage(og, outFile);
      console.log(`Saved: ${outFile}`);
    } catch (err) {
      console.error(`Failed for ${p.url}: ${err.message}`);
    }
  }
  console.log('Done.');
})();
