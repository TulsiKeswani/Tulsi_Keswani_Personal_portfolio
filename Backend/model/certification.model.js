const mongoose = require("mongoose");
const CertificationSchema = new mongoose.Schema({
    tagline : {
        type : String,
        required : true
    },
    // image : {
    //     type : String,
    //     required : true
    // },
    description:{
        type : String,
        required : true
    },
    date : {
        type : Date,
        required : true
    },
    issuer:{
        type : String,
        required : true
    },
    link : {
        type : String,
        required : true
    }
});

module.exports = mongoose.model("Certification",CertificationSchema)