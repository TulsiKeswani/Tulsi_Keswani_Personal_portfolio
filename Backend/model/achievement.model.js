const mongoose = require("mongoose");
const AchievementSchema = new mongoose.Schema({
    tagline : {
        type : String,
        required : true
    },
    description:{
        type : String,
        required : true
    },
    // image : {
    //     type : String,
    //     required : true
    // },
    date : {
        type : Date,
        required : true
    },
    link : {
        type : String
    }
});

module.exports = mongoose.model("Achievement",AchievementSchema)