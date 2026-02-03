const router = require("express").Router();
const Project = require("../controller/project.controller.js")
const checkApiKey = require("../Middlewear/checkApiKey.js")
router.get("/",Project.getController);
router.post("/",checkApiKey,Project.postController);
router.put("/:id",checkApiKey,Project.updateController);
router.delete("/:id",checkApiKey,Project.deleteController);

module.exports = router;