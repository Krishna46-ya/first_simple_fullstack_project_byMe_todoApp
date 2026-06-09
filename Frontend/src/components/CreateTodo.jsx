export function CreateTodo({setchange }){
    return <div>
        <input id="tit" style={{padding: 10 ,margin :10 }}type = "text" placeholder="title"></input><br/>
         <input id="dis" style={{padding: 10 ,margin :10 }} type = "text" placeholder="discription"></input><br/>
        
        <button onClick={
            function (){
                fetch("http://localhost:3000/todo" ,{
                    method :"POST",
                    body : JSON.stringify({
                       title:document.getElementById("tit").value,
                       discription : document.getElementById("dis").value
                    }),headers: {"Content-Type":"application/json"}
                   
                })
                setchange((e)=>e+1)
            }
            
        } style={{padding: 10 ,margin :10 }} >Add a tudo</button>
    </div>
}