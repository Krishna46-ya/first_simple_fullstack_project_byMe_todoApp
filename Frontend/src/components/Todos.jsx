export function Todos({todos, setchange}){
    return <div>
       {todos.map(function (todo){
        return <div>
            <h1>{todo.title}</h1>
            <h2>{todo.discription}</h2>


            <button style={{
                backgroundColor: "blue",
                color:"white",
                padding:"10px",
                borderRadius:"10px",
                border:"1px"
            }} onClick={()=>{
                 fetch("http://localhost:3000/completed" ,{
                    method :"PUT",
                    body : JSON.stringify({
                       id : todo._id
                    }),headers: {"Content-Type":"application/json"}
                   
                })
                setchange(e=>e+1)
            }} >{todo.completed==true ?"compleated":"mark as compleated"}</button>
            </div>
       })}
    </div>

}

