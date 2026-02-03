const router = require("express").Router();
const Education = require("../controller/education.controller.js")
const checkApiKey = require("../Middlewear/checkApiKey.js")
router.get("/",Education.getController);
router.post("/",checkApiKey,Education.postController);
router.put("/:id",checkApiKey,Education.updateController);
router.delete("/:id",checkApiKey,Education.deleteController);

module.exports = router;