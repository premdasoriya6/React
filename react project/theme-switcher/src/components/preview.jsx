function Preview({theme}) {
    return ( 
        <div style={{
            marginTop: "30px",
            padding:"15px",
            border:"1px solid gray",
            borderRadius: "10px",
            backgroundColor:theme === "Light" ? "#3b3939" :"#fff",
            color:theme==="Light" ? "#fff" : "#000",
            boxShadow: theme === "Light" ? "#00000089 0 5px 10px" : "#ffffff89 0 5px 10px",
            transition:"0.6s"
        }}>
            <h2>Preview Section</h2>
            <p> Theme Applied :{theme}</p>
        </div>
     );
}

export default Preview;