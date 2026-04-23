// Home.jsx
import {createContext, useState , useEffect } from "react";
import BlogList from "./BlogList";

function Home() {  
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(true);

function fetchBlogs() {
  fetch("http://localhost:5000/blogs/")
    .then((response) => response.json())
    .then((data) => setBlogs(data))
    .catch((error) => console.error("Error fetching blogs:", error));
}
useEffect(()=>{
  fetchBlogs();
  setIsPending(false);
},[]);

return (
   <div>         
            { error && <div>{ error }</div> }
            { isPending && <div>Loading...</div> }            
            {blogs && <BlogList blogs={blogs} /> }               
   </div>
  )
  } 
  
export default Home;
// export { LikesContext };
