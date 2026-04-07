const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    techStack: [{ type: String, trim: true }],
    owner: { type: String, required: true, trim: true },
    collaborators: [{ type: String, trim: true }],
    status: {
      type: String,
      enum: ["Planning", "In Progress", "Completed"],
      default: "Planning"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
