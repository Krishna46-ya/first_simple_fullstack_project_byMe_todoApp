"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const cors_1 = __importDefault(require("cors"));
app.use((0, cors_1.default)());
const mongoose = require("mongoose");
const { createTodo, updateTodo } = require("./types");
const { todo } = require("./db");
app.use(express_1.default.json());
app.post("/todo", function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const createPayLoad = req.body;
        const parsedPayLoad = createTodo.safeParse(createPayLoad);
        if (!parsedPayLoad.success) {
            res.status(400).json({
                msg: "you send the wrong inputs",
            });
            return;
        }
        yield todo.create({
            title: createPayLoad.title,
            discription: createPayLoad.discription,
            completed: false
        });
        res.json({
            msg: "todo created"
        });
    });
});
app.get("/todos", function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const todos = yield todo.find();
        res.json({
            todos
        });
    });
});
app.put("/completed", function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const updatedPayLoad = req.body;
        const parsedPayLoad = updateTodo.safeParse(updatedPayLoad);
        if (!parsedPayLoad.success) {
            res.status(400).json({
                msg: "you sent the wrong input",
            });
            return;
        }
        yield todo.updateOne({
            _id: req.body.id
        }, {
            completed: true
        });
        res.json({
            msg: "todo marked as compleated"
        });
    });
});
app.listen(3000);
