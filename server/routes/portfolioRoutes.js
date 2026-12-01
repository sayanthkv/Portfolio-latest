import express from "express";
import { Portfolio } from "../models/Portfolio.js";
import { portfolioSeed } from "../seed/portfolioData.js";

const router = express.Router();

async function getOrSeedPortfolio() {
  let doc = await Portfolio.findOne({ key: "main" }).lean();
  if (!doc) {
    doc = await Portfolio.create({ key: "main", ...portfolioSeed });
    doc = doc.toObject();
  }
  return doc;
}

router.get("/", async (_req, res, next) => {
  try {
    const data = await getOrSeedPortfolio();
    res.json({
      profile: data.profile,
      projects: data.projects,
      archiveProjects: data.archiveProjects,
      skillGroups: data.skillGroups,
      architecturePractices: data.architecturePractices,
      journey: data.journey,
      philosophyQuote: data.philosophyQuote,
      aboutContent: data.aboutContent,
      stackMarquee: data.stackMarquee,
    });
  } catch (err) {
    next(err);
  }
});

router.get("/projects", async (_req, res, next) => {
  try {
    const data = await getOrSeedPortfolio();
    res.json({
      projects: data.projects,
      archiveProjects: data.archiveProjects,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
