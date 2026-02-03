const mongoose = require("mongoose");
const IntroSchema = new mongoose.Schema({
        name : {
            type : String,
            required : true
        },
        tag_line : {
            type : String,
            required : true
        },
        // image:{
        //     type : String,
        //     required : true
        // },
        career_objective : {
            type : String,
            required : true
        },
        phoneNumber : {
            type : String,
            required : true
        },
        email : {
            type : String,
            required : true
        }
});

module.exports = mongoose.model("Intro",IntroSchema)