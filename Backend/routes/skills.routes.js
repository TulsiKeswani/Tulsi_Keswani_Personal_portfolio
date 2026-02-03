const router = require("express").Router();
const Skills = require("../controller/skills.controller.js")
const checkApiKey = require("../Middlewear/checkApiKey.js")
router.get("/",Skills.getController);
router.post("/",checkApiKey,Skills.postController);
router.put("/:id",checkApiKey,Skills.updateController);
router.delete("/:id",checkApiKey,Skills.deleteController);

module.exports = router;