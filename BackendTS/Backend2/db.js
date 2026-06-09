"use strict";
const mongoose = require("mongoose");
const { string, boolean } = require("zod");
mongoose.connect("mongodb+srv://krishnayadav46846:ClEz8CQXV9OmLlrm@cluster0.kksukgp.mongodb.net/toDoList");
const toDoSchema = mongoose.Schema({
    title: String,
    discription: String,
    completed: Boolean
});
const todo = mongoose.model('todos', toDoSchema);
module.exports = {
    todo
};
