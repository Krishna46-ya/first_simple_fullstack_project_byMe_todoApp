import express from "express"
const app = express();

import cors from "cors";
app.use(cors())

const mongoose = require ("mongoose");
const { createTodo, updateTodo } = require("./types");
const {  todo } = require("./db");
app.use(express.json());

app.post("/todo",async function(req ,res){
    const createPayLoad = req.body;
    const parsedPayLoad = createTodo.safeParse(createPayLoad);
    if(!parsedPayLoad.success){
        res.status(400).json({
            msg : "you send the wrong inputs",
        })
        return;
    }
   
    await todo.create({
        title: createPayLoad.title,
        discription: createPayLoad.discription,
        completed : false
    })

    res.json({
        msg: "todo created"
    })

})

app.get("/todos",async function(req ,res){
    const todos = await todo.find();
    res.json({
        todos
    })
})

app.put("/completed",async function(req ,res){
    const updatedPayLoad =req.body;
    const parsedPayLoad = updateTodo.safeParse(updatedPayLoad);
    if(!parsedPayLoad.success){
        res.status(400).json({
            msg :"you sent the wrong input",
        })
        return;
    }
    await todo.updateOne({
        _id: req.body.id  
    },{
        completed: true
    })
    res.json({
        msg:"todo marked as compleated"
    })
})

app.listen(3000)

