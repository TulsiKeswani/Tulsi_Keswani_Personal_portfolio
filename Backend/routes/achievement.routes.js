const router = require("express").Router();
const Achievement = require("../controller/achievement.controller.js")
const checkApiKey = require("../Middlewear/checkApiKey.js")
router.get("/",Achievement.getController);
router.post("/",checkApiKey,Achievement.postController);
router.put("/:id",checkApiKey,Achievement.updateController);
router.delete("/:id",checkApiKey,Achievement.deleteController);

module.exports = router;