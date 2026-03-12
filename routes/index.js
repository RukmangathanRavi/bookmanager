const express = require("express");
const customRouter = express.Router();
const {
  createBook,
  getAllBooks,
  findSingleBook,
  deleteBooks,
  updateBooks,
} = require("../controller/booksController/bookController");

customRouter.delete("/findOne/:id", (req, res) => {
  deleteBooks(req, res);
});

customRouter.put("/findOne/:id", (req, res) => {
  updateBooks(req, res);
});

customRouter.get("/findOne/:id", (req, res) => {
  findSingleBook(req, res);
});

customRouter.post("/create", (req, res) => {
  createBook(req, res);
});

customRouter.get("/", (req, res) => {
  getAllBooks(req, res);
});

module.exports = {
  customRouter,
};
