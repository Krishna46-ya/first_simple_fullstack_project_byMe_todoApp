"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const zod_1 = __importDefault(require("zod"));
const createTodo = zod_1.default.object({
    title: zod_1.default.string(),
    discription: zod_1.default.string()
});
const updateTodo = zod_1.default.object({
    id: zod_1.default.string()
});
module.exports = {
    createTodo: createTodo,
    updateTodo: updateTodo
};
