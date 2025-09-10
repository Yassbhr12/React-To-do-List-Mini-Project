import React from "react";
import { useState } from "react";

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
          {items.map(item=> item && <li key={item}>{item}</li>)}
          
        </ul>
      </div>
    </div>
  );
}

export default App;
