const app = require("./app.js");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });

mongoose
  .connect(process.env.CONN_STR, {
    useNewUrlParser: true,
    // useUnifiedTopology: true,
  })
  .then((conn) => {
    console.log("DB connection successful");
  })
  .catch((err) => {
    console.log("DB connection error ", err);
  });

const port = process.env.PORT || 6500;
app.listen(port, () => {
  console.log(`Server has started running http://localhost:${port}`);
});
