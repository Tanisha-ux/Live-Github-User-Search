import { useState,useEffect,useCallback } from 'react'
import users from "./data.js";
import './App.css'

function App() {
  const[username,setUsername]=useState("");
  const [history, setHistory] = useState([]);
  const[userinfo,setUserinfo]=useState(null);
  const[message,setMessage]=useState("");
  
  

  const handleSearch=useCallback(async()=>{
    

    let url=`https://api.github.com/users/${username}`;
    try{
      const user=await fetch(url);
      const data=await user.json();

      if (data.message === "Not Found") {
         setMessage("User not found");
         setUserinfo(null);
      } else {
        setMessage("User found")
        setUserinfo(data);
  
      }
      
    }
    catch(e){
      console.log(e);
      setMessage("Error fetching user!");
      setUserinfo(null);
    }

    setTimeout(() => setMessage(""), 3000);

  },[username]);

  useEffect(()=>{
    if (!username) return;

    const timer=setTimeout(() => {
      handleSearch();
    }, 1000);

    return () => clearTimeout(timer);
    

  },[username,handleSearch]);

  
  
  return (
    <>
    <div className="container">
    <h1>Live Github User Search</h1>
    <div className="form">

    <input 
    className="search" 
    placeholder="Enter a username to search ....."
    value={username}
    onChange={(e)=>setUsername(e.target.value.trim())}
    ></input>

    


     <button
     className="btn" 
     onClick={handleSearch}
     >
     Search</button>

    </div>

    {message && (
        <div style={{ color: message.includes("found") ? "green" : "red" }}>
          {message}
        </div>
    )}

    {userinfo && (
      <div className="user-card">
      <h3>{userinfo.login}</h3>
      <img src={userinfo.avatar_url} alt={userinfo.login} width={300} height={300} />
      <a href={userinfo.html_url} >View Profile</a>

      </div>
    )
    }




     </div> 
    </>
  )
}

export default App
