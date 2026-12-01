import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    profile: { type: mongoose.Schema.Types.Mixed, required: true },
    projects: { type: [mongoose.Schema.Types.Mixed], default: [] },
    archiveProjects: { type: [mongoose.Schema.Types.Mixed], default: [] },
    skillGroups: { type: [mongoose.Schema.Types.Mixed], default: [] },
    architecturePractices: { type: [mongoose.Schema.Types.Mixed], default: [] },
    journey: { type: [mongoose.Schema.Types.Mixed], default: [] },
    philosophyQuote: { type: mongoose.Schema.Types.Mixed, required: true },
    aboutContent: { type: mongoose.Schema.Types.Mixed, required: true },
    stackMarquee: { type: [String], default: [] },
  },
  { timestamps: true },
);

export const Portfolio = mongoose.model("Portfolio", portfolioSchema);
