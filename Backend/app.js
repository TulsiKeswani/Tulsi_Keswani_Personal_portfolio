const express = require("express");
require("dotenv").config()
const routes = require("./routes/index.js");
const app = express();
const port = process.env.PORT;
const mongoose = require("mongoose")
const url = process.env.MONGO_URL;
async function main(){
    await mongoose.connect(url)
}

main()
.then(() => console.log("Database connected"))
.catch((err) => console.log(err.message))

app.use(routes);
app.listen(port,() => {
    console.log(`Server start on port ${port}`)
})