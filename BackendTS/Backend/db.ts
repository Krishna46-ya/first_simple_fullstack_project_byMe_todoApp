import mongoose from "mongoose"

mongoose.connect("mongodb+srv://krishnayadav46846:ClEz8CQXV9OmLlrm@cluster0.kksukgp.mongodb.net/toDoList")

export interface Todo {
    title : string,
    discription : string,
    completed : boolean
}


const toDoSchema = new mongoose.Schema<Todo>({
    title: {type  : String, required :true},
    discription: {type :String, required:true},
    completed: {type: Boolean, default:false}
})

export const todo = mongoose.model('todos', toDoSchema);

