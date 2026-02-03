const mongoose = require("mongoose");
const EducationSchema = new mongoose.Schema({
    institution : {
        type : String,
        required : true
    },
    cgpa : {
        type : Number,
        required : true
    },
    issueddate : {
        type : Date,
        required : true
    },
    courseType:{
        type : String
    }
});

module.exports = mongoose.model("Education",EducationSchema)