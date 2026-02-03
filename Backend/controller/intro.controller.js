const IntroModel = require("../model/intro.model");
class Intro {
  async getController(req, res) {
    try {
      const data = await IntroModel.findOne({});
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
      const { name, tag_line, career_objective, phoneNumber, email } = req.body || {};
      if (!name || !tag_line || !career_objective || !phoneNumber || !email) {
        return res.status(400).json({ message: "All Fields Are reuqired" });
      }
      const intro = new IntroModel({
        name,
        tag_line,
        career_objective,
        phoneNumber,
        email,
      });
      await intro.save();
      return res.status(201).json({ message: "Intro Saved Sucessfully" });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }
  async updateController(req, res) {
    try {
      const { name, tag_line, career_objective, phoneNumber, email } = req.body || {};
      if (!name || !tag_line || !career_objective || !phoneNumber || !email) {
        return res.status(400).json({ message: "All Fields Are reuqired" });
      }
      const newIntro = {
        name,
        tag_line,
        career_objective,
        phoneNumber,
        email,
      };
      const updatedIntro = await IntroModel.findOneAndUpdate({}, newIntro, {
        new: true,
        upsert: true,
      });
      return res
        .status(200)
        .json({ message: "Intro Updated Successfully", data: updatedIntro });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }
  async deleteController(req, res) {
    try {
      const data = await IntroModel.findOneAndDelete({});
      return res.status(200).json({ message: "Intro deleted Successfully",data : data });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
  }
}

module.exports = new Intro();
