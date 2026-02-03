const ServiceModel = require("../model/service.model.js")

class Service {
  async getController(req, res) {
    try {
      const data = await ServiceModel.find();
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
      const { title, features, support_project_links} = req.body || {};
      if (!title || !features || !support_project_links) {
        return res.status(400).json({ message: "All Fields Are required" });
      }

      if(!Array.isArray(features) || !Array.isArray(support_project_links) || features.length == 0 || support_project_links.length == 0 ){
          return res.status(400).json({"message" : "Features and support_project_links must be non empty array"})
      }
      const service = new ServiceModel({
        title,
        features,
        support_project_links
      });

      await service.save();
      return res
        .status(201)
        .json({ message: "service details Saved Sucessfully" });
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
      const { title, features, support_project_links} = req.body || {};
      if (!title || !features || !support_project_links) {
        return res.status(400).json({ message: "All Fields Are required" });
      }

      if(!Array.isArray(features) || !Array.isArray(support_project_links) || features.length == 0 || support_project_links.length == 0){
          return res.status(400).json({"message" : "Features and support_project_links must be non empty array"})
      }
      const data = await ServiceModel.findById(id);
      if (!data)
        return res.status(404).json({ message: "Service Details Not Found" });

      const updatedService = {
        title,
        features,
        support_project_links
      };
      const updatedData = await ServiceModel.findByIdAndUpdate(
        id,
        updatedService,
        {
          new: true,
        },
      );

      return res.status(200).json({
        message: "Service Details Updated Successfully",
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
      const data = await ServiceModel.findById(id);
      if (!data)
        return res.status(404).json({ message: "Service Details Not Found" });
      const deletedData = await ServiceModel.findByIdAndDelete(id);
      return res.status(200).json({
        message: "Service Details deleted Successfully",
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

module.exports = new Service();
