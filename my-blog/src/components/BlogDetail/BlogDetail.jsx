import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';
import CommentSection from '../CommentSection/CommentSection';
import './BlogDetail.css';
import { Link } from 'react-router-dom';

const BlogDetail =() =>{
  const {id} = useParams();
  const[post, setPost] = useState(null);
  const[loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() =>{
        axios.get(`http://localhost:8080/api/posts/${id}`)
        .then(res=>{
          setPost(res.data);
            setLoading(false);
        })
        .catch(err =>{
          console.log("error fetching post", err);
          setLoading(false);
        })
  },[id]);

  if(loading) return<div>loading...</div>
  if(!post) return <div className='not-found'>Post not found</div>

    const handleDelete =() =>{
    if(window.confirm("Are you sure you want to delete this post?")){
      axios.delete(`http://localhost:8080/api/posts/${post.id}`)
      .then(() =>{
        alert("Post deleted");
        navigate("/");
      })
      .catch((err) =>console.error("Delete failed", err));
    }
  };

  return(
    <div className='blog-detail-container'>
      <article className='blog-post'>
        <h1 className='post-title'>{post.title}</h1>
        <div className='post-meta'>
          <span className='post-category'>{post.category}</span>
          <span className='post-author'>By {post.author}</span>
          <span className='post-date'>{post.date}</span>
          <span className='post-read-time'>{post.readTime}</span>
        </div>
        {post.image && (
        <div className="blog-image-container">
          <img src={`http://localhost:8080${post.image}`}
          alt={post.title}
          className="blog-image"/>
        </div>
      )}
        <div className='post-content'>
          {post.content.split('\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
          ))}
          <Link to={`/edit/${post.id}`}>
          <button style={{marginRight: '10px'}}>Edit</button>
          </Link>
          <button className='delete-btn' onClick={handleDelete}>Delete</button>
        </div>
      </article>
    </div>
  )
}

export default BlogDetail;