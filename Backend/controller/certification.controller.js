const CertificationModel = require("../model/certification.model.js")
class Certification {
    async getController(req, res) {
    try {
      const data = await CertificationModel.find();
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
      const { tagline, description,issuer, date, link } = req.body || {};
      if (!description || !tagline || !date || !link || !issuer) {
        return res.status(400).json({ message: "All Fields Are required" });
      }
      const certificate = new CertificationModel({
        tagline,
        description,
        date,
        link,
        issuer
      });
      await certificate.save();
      return res.status(201).json({ message: "certification Saved Sucessfully" });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }
  async updateController(req, res) {
    try {
      const { tagline, description,issuer, date, link } = req.body || {};
      const { id } = req.params;
      if (!description || !tagline || !date || !issuer || !link) {
        return res.status(400).json({ message: "All Fields Are required" });
      }
      const data = await CertificationModel.findById(id);
      if (!data) return res.status(404).json({"message" : "Certification Not Found"});

      const updatedCertificate = {
        tagline,
        description,
        date,
        link,
        issuer
      };
      const updatedData = await CertificationModel.findByIdAndUpdate(
        id,
        updatedCertificate,
        {
          new: true,
        },
      );

      return res
        .status(200)
        .json({
          message: "Certificate Updated Successfully",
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
      const data = await CertificationModel.findById(id);
      if (!data) return res.status(404).json({"message" : "Certification Not Found"});
      const deletedData = await CertificationModel.findByIdAndDelete(id);
      return res
        .status(200)
        .json({ message: "Certificate deleted Successfully", data: deletedData });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }
}

module.exports = new Certification();