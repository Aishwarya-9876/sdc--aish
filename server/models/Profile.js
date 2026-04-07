const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    title: { type: String, default: "" },
    bio: { type: String, default: "" },
    skills: [{ type: String, trim: true }],
    interests: [{ type: String, trim: true }],
    projects: [{ type: String, trim: true }],
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
