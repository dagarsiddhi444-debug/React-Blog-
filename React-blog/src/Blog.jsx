// Blog.jsx
function Blog({blog}) {
  
    return(
        <div>
            <h2>{blog.title}</h2>
            <img width={300} src={blog.img} alt={blog.title} />
            <p>Written by {blog.author}</p>            
        </div>
    );  
}

export default Blog;