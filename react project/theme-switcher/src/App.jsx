import { useState } from "react"
import ThemeButton from "./components/Themebutton";
import Preview from "./components/preview";

function App() {
  const[theme ,setTheme] = useState("Light");
  return (
    <>
      <div style={{
        height:"100vh",
        padding:"20px",
        backgroundColor:theme === "Light" ? "#ffff" : "#3b3939",
        color:theme==="Light" ? "#000" : "#fff",
        transition: "0.5s"

      }}>
        <h1>Theme Switcher App</h1>
        
        <ThemeButton theme={theme} setTheme={setTheme}/>
        <Preview theme={theme}/>
      </div>
    </>
  )
}        

export default App
