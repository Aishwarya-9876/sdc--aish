const mongoose = require("mongoose");

const opportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["Looking for teammates", "Hiring for project roles", "Hackathon team openings"],
      required: true
    },
    description: { type: String, required: true },
    requiredSkills: [{ type: String, trim: true }],
    postedBy: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Opportunity", opportunitySchema);
