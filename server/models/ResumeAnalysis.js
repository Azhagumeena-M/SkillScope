const mongoose = require("mongoose");

const resumeAnalysisSchema = new mongoose.Schema(
  {
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    },


    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },


    skills: {
      type: [String],
      default: [],
    },


    score: {
      type: Number,
      default: 0,
    },


    missingSkills: {
      type: [String],
      default: [],
    },


    // Job role recommendations
    recommendedRoles: {
      type: [
        {
          roleName: {
            type: String,
          },

          matchPercentage: {
            type: Number,
          },
        }
      ],
      default: [],
    },

    atsScore:{
    type:Number,
    default:0
},


suggestions:{
    type:[String],
    default:[]
},

  },
  {
    timestamps: true,
  }
);


module.exports = mongoose.model(
  "ResumeAnalysis",
  resumeAnalysisSchema
);