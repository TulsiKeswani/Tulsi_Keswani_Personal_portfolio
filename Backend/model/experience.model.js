const mongoose = require("mongoose");
const ExperienceSchema = new mongoose.Schema({
        companyName : {
            type : String,
            required : true
        },
        role : {
            type : String,
            required : true
        },
        type : {
            type : String,
            required : true,
            enum: ["internship", "full-time"]
        },
        description : {
            type : String,
            required : true
        },
        startDate : {
            type : Date,
            required : true
        },
        endDate : {
            type : String,
            required : true
        }
});

module.exports = mongoose.model("Experience",ExperienceSchema)