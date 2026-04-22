const express = require("express");
const Router = express.Router();

const { createCategory } = require("../controllers/category");

Router.post("", createCategory);

module.exports = Router;
