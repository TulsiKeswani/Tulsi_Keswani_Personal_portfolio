const router = require("express").Router();
const Certification = require("../controller/certification.controller.js")
const checkApiKey = require("../Middlewear/checkApiKey.js")
router.get("/",Certification.getController);
router.post("/",checkApiKey,Certification.postController);
router.put("/:id",checkApiKey,Certification.updateController);
router.delete("/:id",checkApiKey,Certification.deleteController);

module.exports = router;