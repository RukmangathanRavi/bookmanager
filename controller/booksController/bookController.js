const { bookModel } = require("../../model/booksModel");

exports.createBook = async function (req, res) {
  const { Bookname, Author } = req.body;

  const findThedataexists = await bookModel.findOne({
    where: {
      Bookname,
    },
  });

  if (findThedataexists) {
    res.status(409).json({
      message: "Book name already existes",
    });
  } else {
    await bookModel
      .create({
        ...req.body,
      })
      .then((success) => {
        res.status(200).json({
          message: "Created Successfully",
        });
      })
      .catch((err) => {
        res.status(500);
      });
  }
};

exports.getAllBooks = async function (req, res) {
  console.log("hello here", req);
  try {
    const helloRupesh = await bookModel.findAll();
    res.status(200).json({
      message: "all Data is here",
      data: helloRupesh,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

exports.findSingleBook = async function (req, res) {
  try {
    const singleOne = await bookModel.findOne({
      where: {
        id: req.params.id,
      },
    });

    if (singleOne) {
      res.status(200).json({
        message: singleOne,
      });
    } else {
      res.status(200).json({
        message: "There is no data in a table for a specific field",
      });
    }
  } catch (err) {
    res.status(500).json({
      message: "Failed",
    });
  }
};

exports.deleteBooks = async function (req, res) {
  try {
    const singleOne = await bookModel.destroy({
      where: {
        id: req.params.id,
      },
    });

    console.log("singleOne", singleOne);

    if (singleOne) {
      res.status(200).json({
        message: "Deleted sucessfully",
      });
    } else {
      res.status(200).json({
        message: "No data to delete",
      });
    }
  } catch (err) {
    res.status(500).json({
      message: "Failed",
    });
  }
};

exports.updateBooks = async function (req, res) {
  try {
    const updateone = await bookModel.update(
      { Author: "Rukmangathan" },
      {
        where: {
          id: req.params.id,
        },
      },
    );

    if (updateone[0]) {
      res.status(200).json({
        message: "done Successfully",
      });
    } else {
      res.status(200).json({
        message: "Invalid ID",
      });
    }

    console.log(updateone, "updateone");
  } catch (e) {
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

// module.exports = { createBook };
