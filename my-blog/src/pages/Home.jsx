import axios from "axios";
import { useEffect, useState } from "react";
import BlogCard from '../components/BlogCard/BlogCard';

const Home =() =>{
  const[posts, setPosts] = useState([]);

  useEffect(() =>{
    axios.get('http://localhost:8080/api/posts')
    .then(res => setPosts(res.data))
    .catch(err => console.error("error fetching posts", err));
  }, []);

  const handleDelete =(id) =>{
    setPosts(prevPosts => prevPosts.filter(post => post.id !== id));
  }

  return(
    <div className="home-container">
      {posts.length === 0?(
        <p>No blogs posts found.</p>
      ) : (
        posts.map(post => <BlogCard key={post.id} post={post} onDelete={handleDelete}/>)
      )}
    </div>
  );
};

export default Home;