import React from "react";
import { useState } from "react";
import { ToDoList } from "./ToDoList";

function App() {
  const [items , setItems] = useState([]);
  const [item , setItem] = useState("");
  


  function handleClick(){
    setItems(previousItems=>[...previousItems , item])
    setItem("")
  }

  function handleChange(event){
    const enterValue = event.target.value
    setItem(enterValue);
  }

  function deleteItem(id){
    setItems((previousItems)=>{
      return previousItems.filter((elm,index)=>{
        return index!== id;
      })
    })

  }
  
  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <div className="form">
        <input onChange={handleChange} type="text" value={item} />
        <button onClick={handleClick}>
          <span>Add</span>
        </button>
      </div>
      <div>
        <ul>

          {items.map(
            (item,index)=>
             item && <ToDoList 
              key={index} 
              id = {index} 
              onChecked = {deleteItem} 
              text = {item} 
             />
             )}
        
        </ul>
      </div>
    </div>
  );
}

export default App;
