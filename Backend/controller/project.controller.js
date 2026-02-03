const ProjectModel = require("../model/project.model.js");

class Project {
  async getController(req, res) {
    try {
      const data = await ProjectModel.find();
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
      const { title, description, github_link, live_link } = req.body || {};
      if (!title || !description || !github_link || !live_link) {
        return res.status(400).json({ message: "All Fields Are required" });
      }
      if (!Array.isArray(description) || description.length === 0) {
        return res.status(400).json({
          message: "Description must be a non-empty array",
        });
      }
      if (description.some((item) => !item.trim())) {
        return res.status(400).json({
          message: "Description cannot contain empty values",
        });
      }

      const project = new ProjectModel({
        title,
        description,
        github_link,
        live_link,
      });

      await project.save();
      return res
        .status(201)
        .json({ message: "Project details Saved Sucessfully" });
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
      const { title, description, github_link, live_link } = req.body || {};
      if (!title || !description || !github_link || !live_link) {
        return res.status(400).json({ message: "All Fields Are required" });
      }
      if (!Array.isArray(description) || description.length === 0) {
        return res.status(400).json({
          message: "Description must be a non-empty array",
        });
      }
      if (description.some((item) => !item.trim())) {
        return res.status(400).json({
          message: "Description cannot contain empty values",
        });
      }

      const data = await ProjectModel.findById(id);
      if (!data)
        return res.status(404).json({ message: "Project Details Not Found" });

      const updatedProject = {
        title,
        description,
        github_link,
        live_link,
      };
      const updatedData = await ProjectModel.findByIdAndUpdate(
        id,
        updatedProject,
        {
          new: true,
        },
      );

      return res.status(200).json({
        message: "Project Details Updated Successfully",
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
      const data = await ProjectModel.findById(id);
      if (!data)
        return res.status(404).json({ message: "Project Details Not Found" });
      const deletedData = await ProjectModel.findByIdAndDelete(id);
      return res.status(200).json({
        message: "Project Details deleted Successfully",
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
module.exports = new Project();
