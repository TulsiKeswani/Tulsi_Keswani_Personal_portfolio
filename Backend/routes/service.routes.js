const router = require("express").Router();
const Service = require("../controller/service.controller.js")
const checkApiKey = require("../Middlewear/checkApiKey.js")
router.get("/",Service.getController);
router.post("/",checkApiKey,Service.postController);
router.put("/:id",checkApiKey,Service.updateController);
router.delete("/:id",checkApiKey,Service.deleteController);

module.exports = router;