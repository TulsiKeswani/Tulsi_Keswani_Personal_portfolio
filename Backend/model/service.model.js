const mongoose = require("mongoose");
const ServiceSchema = new mongoose.Schema({
      title : {
            type : String,
            required : true,
            trim : true
      },
      features : {
            type : [String],
            required : true
      },
      support_project_links : {
            type : [String],
            required : true
      }
});

module.exports = mongoose.model("Service",ServiceSchema)