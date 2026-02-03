const router = require("express").Router();
const SocialLinks = require("../controller/socialLinks.controller.js")
const checkApiKey = require("../Middlewear/checkApiKey.js")
router.get("/",SocialLinks.getController);
router.post("/",checkApiKey,SocialLinks.postController);
router.put("/:id",checkApiKey,SocialLinks.updateController);
router.delete("/:id",checkApiKey,SocialLinks.deleteController);

module.exports = router;