import {useNavigate, useParams } from "react-router";
import { useState, useEffect } from "react";
function BlogDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
      const [blog, setBlog] = useState(null);
      const [error, setError] = useState(null);
      const [isPending, setIsPending] = useState(true);

        const handleClick = () => {
            fetch(`http://localhost:5000/blogs/${id}`, {
                method: "DELETE"
            }).then(() => {
                navigate("/");
            }).catch((error) => {
                console.error("Error deleting blog:", error);
            });
        }

      function fetchBlog() {
        fetch(`http://localhost:5000/blogs/${id}`)
          .then((response) => response.json())
          .then((data) => setBlog(data))
          .catch((error) => {
            setError(error.message);
            setIsPending(false);
          });
      }
      useEffect(()=>{
        fetchBlog();
        setIsPending(false);
      },[]);

   
    return (
        <div className="blog-details">
            {isPending && <div>Loading...</div>}
            {error && <div>{error}</div>}
            {blog && (
                <article>
                    <h2>{blog.title}</h2>
                    <p>Written by {blog.author}</p>
                    <img width={300} src={blog.img} alt={blog.title} />
                    <p>{blog.body}</p>
                    <button onClick={handleClick}>delete</button>
                </article>
            )}

        </div>
    );
}
export default BlogDetails;