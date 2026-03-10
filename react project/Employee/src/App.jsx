import { useState } from 'react'
import './App.css'
function App() {
  const [items ,setItem]= useState(["HTML","CSS"]);

  const additem =() =>
  {
    setItem([...items,"JAVASCRIPT"])
  }
  return (
    <div>
      <h1>SKILLS</h1>       
      {items.map((items, index)=>
      (
        <p key={index}>{items}</p>
      ))}   

      <button onClick={additem}>Add SKills</button>   
    </div>
  );
}

export default App;
