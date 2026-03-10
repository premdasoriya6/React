function ThemeButton({theme , setTheme}) {
    function toggleTheme() {
        setTheme(theme === "Light"? "Dark" : "Light")
    }
    return ( 
        <div>
            <button style={{
                border:"none",
                fontSize:"20px",
                padding:"10px",
                backgroundColor:theme === "Light" ? "#000" :"#fff",
                color: theme  === "Light" ? "#fff": "#000",
                borderRadius:"20px",
                boxShadow: theme === "Light" ? "#00000089 0 5px 10px" : "#ffffff89 0 5px 10px",
                transition:"0.6s"

            }} onClick={toggleTheme}>Switch to {theme === "Light" ? "Dark":"Light"} Mode</button>
        </div>
     );
};

export default ThemeButton;