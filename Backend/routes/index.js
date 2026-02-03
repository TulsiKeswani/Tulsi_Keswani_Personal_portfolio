const express = require("express");
const router = express.Router();

router.use("/portfolio/tulsikeswani/intro",require("./intro.routes.js"))
router.use("/portfolio/tulsikeswani/achievement",require("./achievement.routes.js"))
router.use("/portfolio/tulsikeswani/project",require("./project.routes.js"))
router.use("/portfolio/tulsikeswani/service",require("./service.routes.js"))
router.use("/portfolio/tulsikeswani/skills",require("./skills.routes.js"))
router.use("/portfolio/tulsikeswani/certification",require("./certification.routes.js"))
router.use("/portfolio/tulsikeswani/education",require("./education.routes.js"))
router.use("/portfolio/tulsikeswani/experience",require("./experience.routes.js"))
router.use("/portfolio/tulsikeswani/socialLinks",require("./socialLinks.routes.js"))

module.exports = router;