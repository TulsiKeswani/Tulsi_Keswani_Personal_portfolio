const router = require("express").Router();
const Intro = require("../controller/intro.controller.js")
const checkApiKey = require("../Middlewear/checkApiKey.js")
router.get("/",Intro.getController);
router.post("/",checkApiKey,Intro.postController);
router.put("/:id",checkApiKey,Intro.updateController);
router.delete("/",checkApiKey,Intro.deleteController);
module.exports = router;