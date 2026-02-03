const ExperienceModel = require("../model/experience.model.js");
class Experience {
  async getController(req, res) {
    try {
      const data = await ExperienceModel.find();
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
      const { companyName, role, type, description, startDate, endDate } =
        req.body || {};
      if (
        !companyName ||
        !role ||
        !type ||
        !description ||
        !startDate ||
        !endDate
      ) {
        return res.status(400).json({ message: "All Fields Are required" });
      }
      const experience = new ExperienceModel({
        companyName,
        role,
        type,
        description,
        startDate,
        endDate,
      });

      await experience.save();
      return res
        .status(201)
        .json({ message: "experience details Saved Sucessfully" });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }
  async updateController(req, res) {
    try {
      const { id } = req.params;
      const { companyName, role, type, description, startDate, endDate } =
        req.body || {};
      if (
        !companyName ||
        !role ||
        !type ||
        !description ||
        !startDate ||
        !endDate
      ) {
        return res.status(400).json({ message: "All Fields Are required" });
      }
      const data = await ExperienceModel.findById(id);
      if (!data)
        return res
          .status(404)
          .json({ message: "experience Details Not Found" });

      const updatedExperience = {
        companyName,
        role,
        type,
        description,
        startDate,
        endDate,
      };

      const updatedData = await ExperienceModel.findByIdAndUpdate(
        id,
        updatedExperience,
        {
          new: true,
        },
      );

      return res.status(200).json({
        message: "Experience Details Updated Successfully",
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
      const data = await ExperienceModel.findById(id);
      if (!data)
        return res.status(404).json({ message: "experience Details Not Found" });
      const deletedData = await ExperienceModel.findByIdAndDelete(id);
      return res.status(200).json({
        message: "experience Details deleted Successfully",
        data: deletedData,
      });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }
}

module.exports = new Experience();
