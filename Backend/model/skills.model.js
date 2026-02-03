const mongoose = require("mongoose");

const SkillSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    trim: true,
    unique : true
  },
  skills: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    level: {
      type: Number,
      required: true,
      min: 10,
      max: 100
    }
  }]
});

module.exports = mongoose.model("Skill", SkillSchema);
