import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { isStagingEnabled, registerStagingRobots, sendHtmlFile } from "./staging";

export function serveStatic(app: Express) {
  const distPath = path.resolve(import.meta.dirname, "public");

  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // Keep this ahead of express.static so a public/robots.txt cannot bypass the staging guard.
  registerStagingRobots(app);

  if (!isStagingEnabled()) {
    app.use(express.static(distPath));

    // fall through to index.html if the file doesn't exist
    app.use("*", (_req, res) => {
      res.sendFile(path.resolve(distPath, "index.html"));
    });
    return;
  }

  app.use(express.static(distPath, { index: false }));

  app.use("*", async (req, res, next) => {
    try {
      await sendHtmlFile(req, res, path.resolve(distPath, "index.html"));
    } catch (error) {
      next(error);
    }
  });
}
