const SkillsModel = require("../model/skills.model.js")

class Skills {
  async getController(req, res) {
    try {
      const data = await SkillsModel.find();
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
      const { institution, cgpa, issueddate, courseType } = req.body || {};
      if (!institution || !cgpa || !issueddate) {
        return res.status(400).json({ message: "All Fields Are required" });
      }
      const education = new SkillsModel({
        institution,
        cgpa,
        issueddate,
        courseType,
      });

      await education.save();
      return res
        .status(201)
        .json({ message: "education details Saved Sucessfully" });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }
  async updateController(req, res) {
    try {
      const { institution, cgpa, issueddate, courseType } = req.body || {};
      const { id } = req.params;
      if (!institution || !cgpa || !issueddate) {
        return res.status(400).json({ message: "All Fields Are required" });
      }
      const data = await SkillsModel.findById(id);
      if (!data)
        return res.status(404).json({ message: "Education Details Not Found" });

      const updatedEducation = {
        institution,
        cgpa,
        issueddate,
        courseType,
      };
      const updatedData = await SkillsModel.findByIdAndUpdate(
        id,
        updatedEducation,
        {
          new: true,
        },
      );

      return res.status(200).json({
        message: "Education Details Updated Successfully",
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
      const data = await SkillsModel.findById(id);
      if (!data)
        return res.status(404).json({ message: "Education Details Not Found" });
      const deletedData = await SkillsModel.findByIdAndDelete(id);
      return res.status(200).json({
        message: "Education Details deleted Successfully",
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

module.exports = new Skills();
