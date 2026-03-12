const { Sequelize } = require("sequelize");

const newsequelizeInstance = new Sequelize("books", "root", "12345678", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = {
  newsequelizeInstance,
};
