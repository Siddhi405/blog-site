import { Link } from 'react-router-dom';
import './BlogCard.css';
import axios from 'axios';

const BlogCard = ({ post}) => {

  return (
    <article className="blog-card">
      {post.image && (
        <div className="blog-image-container">
          <img src={`http://localhost:8080${post.image}`}
          alt={post.title}
          className="blog-image"/>
        </div>
      )}
      <div className="blog-content">
        <span className="blog-category">{post.category}</span>
        <h3 className="blog-title">
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </h3>
        <div className="blog-meta">
          <span className="blog-author">By {post.author}</span>
          <span className="blog-date">{post.date}</span>
          <span className="blog-read-time">{post.readTime}</span>
        </div>
        <p className="blog-excerpt">{post.excerpt}</p>
        <Link to={`/post/${post.id}`} className="read-more">Read More →</Link>
       
      </div>
    </article>
  );
};

export default BlogCard;