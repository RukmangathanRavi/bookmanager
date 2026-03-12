const { newsequelizeInstance } = require("../dbConnection/sqConnection");
const { Sequelize } = require("sequelize");

const bookModel = newsequelizeInstance.define(
  "b",
  {
    Bookname: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    Author: {
      type: Sequelize.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "Books",
  },
);

module.exports = {
  bookModel,
};
