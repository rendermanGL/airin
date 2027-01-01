import fs from "fs";
import path from "path";
import type { Express, Request, Response, NextFunction } from "express";

const STAGING_ROBOTS = "User-agent: *\nDisallow: /\n";

const LIVE_ORIGIN = "https://airinjohn.com";
const STAGING_HOST_PATTERN = /https?:\/\/(?:www\.)?testing\.airinjohn\.com/gi;

export function isStagingEnabled(): boolean {
  const siteEnv = (process.env.SITE_ENV || "").trim().toLowerCase();
  const noindex = (process.env.NOINDEX || "").trim().toLowerCase();
  return siteEnv === "staging" || noindex === "1" || noindex === "true";
}

export function applyStagingHeaders(app: Express) {
  app.use((_req: Request, res: Response, next: NextFunction) => {
    if (isStagingEnabled()) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
    }
    next();
  });
}

export function registerStagingRobots(app: Express) {
  app.get("/robots.txt", (req, res, next) => {
    if (!isStagingEnabled()) {
      next();
      return;
    }
    res.type("text/plain").send(STAGING_ROBOTS);
  });
}

function stagingRobotsTargets(): string[] {
  const cwd = process.cwd();
  return [
    path.join(cwd, "robots.txt"),
    path.join(cwd, "public", "robots.txt"),
    path.join(cwd, "dist", "public", "robots.txt"),
    path.join(cwd, "public_html", "robots.txt"),
    path.resolve(cwd, "..", "public_html", "robots.txt"),
    path.resolve(cwd, "..", "..", "public_html", "robots.txt"),
    path.resolve(cwd, "..", "..", "..", "public_html", "robots.txt"),
    path.join(import.meta.dirname, "public", "robots.txt"),
  ];
}

export function publishStagingRobotsFile() {
  if (!isStagingEnabled()) return;

  for (const filePath of stagingRobotsTargets()) {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) continue;
    const alreadyPresent = fs.existsSync(filePath);
    const publicDir = dir.endsWith(`${path.sep}public`) || dir.endsWith(`${path.sep}public_html`);
    if (!alreadyPresent && !publicDir) continue;
    try {
      fs.writeFileSync(filePath, STAGING_ROBOTS);
    } catch {
      // Hostinger may serve a static robots.txt from a directory this process cannot write.
    }
  }
}

function liveUrlForRequest(req: Request): string {
  const raw = (req.originalUrl || req.url || "/").split("?")[0] || "/";
  const path = raw.startsWith("/") ? raw : `/${raw}`;
  return `${LIVE_ORIGIN}${path === "/" ? "/" : path}`;
}

export function applyStagingHtml(html: string, req: Request): string {
  if (!isStagingEnabled()) return html;

  let next = html.replace(STAGING_HOST_PATTERN, LIVE_ORIGIN);

  if (!/name=["']robots["']/i.test(next)) {
    next = next.replace(
      /<head([^>]*)>/i,
      `<head$1>\n    <meta name="robots" content="noindex, nofollow" />`,
    );
  }

  const canonical = liveUrlForRequest(req);
  if (/rel=["']canonical["']/i.test(next)) {
    next = next.replace(
      /<link[^>]*rel=["']canonical["'][^>]*>/i,
      `<link rel="canonical" href="${canonical}" />`,
    );
  } else {
    next = next.replace(
      /<\/head>/i,
      `    <link rel="canonical" href="${canonical}" />\n  </head>`,
    );
  }

  if (/property=["']og:url["']/i.test(next)) {
    next = next.replace(
      /<meta[^>]*property=["']og:url["'][^>]*>/i,
      `<meta property="og:url" content="${LIVE_ORIGIN}" />`,
    );
  }

  if (!next.includes("window.__AIRIN_STAGING__")) {
    next = next.replace(
      /<\/head>/i,
      `    <script>window.__AIRIN_STAGING__=true;</script>\n  </head>`,
    );
  }

  return next;
}

export async function sendHtmlFile(
  req: Request,
  res: Response,
  filePath: string,
  transform?: (html: string) => Promise<string> | string,
) {
  let html = await fs.promises.readFile(filePath, "utf-8");
  if (transform) {
    html = await transform(html);
  }
  html = applyStagingHtml(html, req);
  res.status(200).set({ "Content-Type": "text/html" }).end(html);
}
