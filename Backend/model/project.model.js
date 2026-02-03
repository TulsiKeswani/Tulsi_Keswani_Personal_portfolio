const mongoose = require("mongoose");
const ProjectSchema = new mongoose.Schema({
       title : {
            type : String,
            required : true
       },
       description :{
            type : [String],
            required : true
       },
       github_link : {
            type : String,
            required : true,
       },
       live_link : {
            type : String,
            required : true
       },
     //   image : {
     //        type : String,
     //        required : true
     //   }
});

module.exports = mongoose.model("Project",ProjectSchema)