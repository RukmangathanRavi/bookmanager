const express = require("express");
const { Sequelize } = require("sequelize");
const { newsequelizeInstance } = require("./dbConnection/sqConnection");
const app = express();
const { createBook } = require("./controller/booksController/bookController");
const { customRouter } = require("./routes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(express.json());

//Route Handle:
app.use("/books", customRouter);

newsequelizeInstance
  .authenticate()
  .then(() => {
    console.log("DB connection was sucessful");
    newsequelizeInstance.sync({ alter: true });
    app.listen(4000, () => console.log("Working as expected"));
  })
  .catch((err) => {
    console.log(err);
  });
