const AchievementModel = require("../model/achievement.model.js");

class Achievement {
  async getController(req, res) {
    try {
      const data = await AchievementModel.find();
      res.status(200).json(data);
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }

  async postController(req, res) {
    try {
      const { tagline, description, date, link } = req.body || {};
      if (!description || !tagline || !date) {
        return res.status(400).json({ message: "All Fields Are required" });
      }
      const achievement = new AchievementModel({
        tagline,
        description,
        date,
        link,
      });
      await achievement.save();
      return res.status(201).json({ message: "Achievement Saved Sucessfully" });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }
  async updateController(req, res) {
    try {
      const { tagline, description, date, link } = req.body || {};
      const { id } = req.params;
      if (!description || !tagline || !date) {
        return res.status(400).json({ message: "All Fields Are required" });
      }
      const data = await AchievementModel.findById(id);
      if (!data) return res.status(404).json({"message" : "Achievement Not Found"});

      const updatedAchievemnt = {
        tagline,
        description,
        date,
        link,
      };
      const updatedData = await AchievementModel.findByIdAndUpdate(
        id,
        updatedAchievemnt,
        {
          new: true,
        },
      );

      return res
        .status(200)
        .json({
          message: "Achievement Updated Successfully",
          data: updatedData,
        });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }

  async deleteController(req, res) {
    try {
      const { id } = req.params;
      const data = await AchievementModel.findById(id);
      if (!data) return res.status(404).json({"message" : "Achievement Not Found"});
      const deletedData = await AchievementModel.findByIdAndDelete(id);
      return res
        .status(200)
        .json({ message: "Achievement deleted Successfully", data: deletedData });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }
}

module.exports = new Achievement();
