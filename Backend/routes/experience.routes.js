const router = require("express").Router();
const Experience = require("../controller/experience.controller.js")
const checkApiKey = require("../Middlewear/checkApiKey.js")
router.get("/",Experience.getController);
router.post("/",checkApiKey,Experience.postController);
router.put("/:id",checkApiKey,Experience.updateController);
router.delete("/:id",checkApiKey,Experience.deleteController);

module.exports = router;