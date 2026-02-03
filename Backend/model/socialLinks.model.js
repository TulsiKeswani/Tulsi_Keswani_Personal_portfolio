const mongoose = require("mongoose");

const SocialLinkSchema = new mongoose.Schema({
    platform : {
        type : String,
        required : true,
        trim : true,
        enum: ["github", "linkedin", "twitter", "leetcode", "facebook"]
    },
    link : {
        type : String,
        required : true
    },
    icon :{
        type : String,
        required : true,
        enum: ["github", "linkedin", "twitter", "leetcode", "facebook"]
    }
});

module.exports = mongoose.model("sociallink", SocialLinkSchema);
