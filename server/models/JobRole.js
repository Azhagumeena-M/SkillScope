const mongoose = require("mongoose");

const jobRoleSchema = new mongoose.Schema(
{
    roleName:{
        type:String,
        required:true
    },

    requiredSkills:{
        type:[String],
        default:[]
    }

},
{
    timestamps:true
}
);


module.exports = mongoose.model(
    "JobRole",
    jobRoleSchema
);