// Create.jsx
import { useState } from "react";
import { useNavigate } from "react-dom-";
function Create() {
    const [title, setTitle] = useState('');
    const [img, setImg] = useState('');
    const [body, setBody] = useState('');
    const [author, setAuthor] = useState('mario');
    const navigate = useNavigate();

    const handlesubmit = (e) => {
        e.preventDefault();
        const blog = { title, img, body, author };
        fetch('http://localhost:5000/blogs/', { 
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(blog)
        }).then(() => {
          navigate('/');
        }).catch((error) => console.error("Error adding blog:", error));
    }
   return (
    <div className="create">
      <h2>Add a New Blog</h2>
      <form onSubmit={handlesubmit} >
        <label>Blog title:</label>
        <input 
          type="text" 
          required 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label>Blog Image:</label>
        <input 
          type="text" 
          required 
          value={img}
          onChange={(e) => setImg(e.target.value)}
        />
        <label>Blog body:</label>
        <textarea
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
        ></textarea>
        <label>Blog author:</label>
        <select
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        >
          <option value="mario">mario</option>
          <option value="yoshi">yoshi</option>
        </select>
        <button>Add Blog</button>
      </form>
    </div>
  );
}

export default Create;

// Create a form with:
    // Blog Title (input)
    // Blog Body (textarea)
    // Author (dropdown)
// Manage form data using:
    // useState
// Handle form submission:
    // Prevent default reload
    // Create a blog object
// Send data to backend:
    // Use fetch()
// POST request to:
    // http://localhost:5000/blogs/
// Redirect user:
    // Use useNavigate
    // Redirect to homepage (/)