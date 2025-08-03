// import { useState } from 'react';
// import './CommentSection.css';

// const CommentSection = ({ postId, comments }) => {
//   const [commentText, setCommentText] = useState('');
//   const [allComments, setAllComments] = useState(comments);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!commentText.trim()) return;
    
//     const newComment = {
//       id: allComments.length + 1,
//       postId,
//       name: "Current User",
//       email: "user@example.com",
//       content: commentText,
//       date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
//     };
    
//     setAllComments([...allComments, newComment]);
//     setCommentText('');
//   };

//   return (
//     <div className="comment-section">
//       <h3 className="comment-title">Comments ({allComments.length})</h3>
      
//       <form onSubmit={handleSubmit} className="comment-form">
//         <textarea
//           value={commentText}
//           onChange={(e) => setCommentText(e.target.value)}
//           placeholder="Add a comment..."
//           className="comment-input"
//           required
//         />
//         <button type="submit" className="comment-submit">Post Comment</button>
//       </form>
      
//       <div className="comments-list">
//         {allComments.map(comment => (
//           <div key={comment.id} className="comment">
//             <div className="comment-header">
//               <span className="comment-author">{comment.name}</span>
//               <span className="comment-date">{comment.date}</span>
//             </div>
//             <p className="comment-content">{comment.content}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CommentSection;

import { useState, useEffect } from 'react';
import axios from 'axios';
import './CommentSection.css';

const CommentSection =({postId}) =>{
  const[commentText, setCommentText] = useState('');
  const[allComments, setAllComments] =useState([]);

  useEffect(() =>{
     axios.get(`http://localhost:8080/api/comments/${postId}`)
     .then(res=> setAllComments(res.data))
     .catch(err => console.log("error loading comments", err)
     )
  }, [postId]);

  const handleSubmit =(e) =>{
    e.preventDefault();
    if(!commentText.trim()) return;

    const newComment ={
      content : commentText,
      name : "Current User",
      email : "user@example.com",
      date : new Date().toISOString()
    };

     axios.post(`http://localhost:8080/api/comments/${postId}`, newComment)
     .then(res =>{
      setAllComments([...allComments, res.data]);
      setCommentText('');
     })
     .catch(err => console.error("Error posting comment", err));
  };

  return(
    <div className='comment-section'>
      <h3 className='comment.title'>Comments ({allComments.length})</h3>
      <form onSubmit={handleSubmit} className='comment-form'>
        <textarea value={commentText} 
        onChange={(e) =>setCommentText(e.target.value)}
        placeholder='Add a comment...'
        className='comment-input'
        required></textarea>
        <button type='submit' className='comment-submit'>Post Comment</button>
      </form>

       <div className="comments-list">
        {allComments.map(comment => (
          <div key={comment.id} className="comment">
            <div className="comment-header">
              <span className="comment-author">{comment.name}</span>
              <span className="comment-date">{new Date(comment.date).toLocaleDateString()}</span>
            </div>
            <p className="comment-content">{comment.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CommentSection;