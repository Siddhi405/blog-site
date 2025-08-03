import { useState } from 'react';
import axios from 'axios';
import './CreatePost.css';
import { useNavigate } from 'react-router-dom';

const CreatePost =() =>{
    const navigate = useNavigate();
    const[post, setPost] = useState({
        title :'',
        content :'',
        category :'',
        image :'', 
        author :'',
        date :'',
        readTime:''
    });

    const[imageFile, setImageFile] = useState(null);

    const handleChange =(e) =>{
        setPost(prev =>({...post, [e.target.name] : e.target.value}));
    };

    const handleImageUpload = async(e) =>{
        const file = e.target.files[0];
        setImageFile(file);
        const formData = new FormData();
        formData.append('file', file);
        try{
            const res = await axios.post('http://localhost:8080/api/posts/upload-image', formData,{
                 headers: { 'Content-Type': 'multipart/form-data' }
            })
            setPost(prev =>({...post, image:res.data}));
        }catch(err){
            console.error("Image upload failed", err);
        }
    };

    const handleSubmit =(e) =>{
        e.preventDefault();
        console.log("Creating post:", post);
        axios.post('http://localhost:8080/api/posts', post)
        .then(() =>{
            alert("Post created");
            navigate("/");
        })
        .catch(err => console.log("Post creation failed", err))
    };

    return(
        <div className='create-post-container'>
            <h2>Create a new Blog Post</h2>
            <form onSubmit={handleSubmit} className='create-post-form'>
                <input type='text' name='title' placeholder='Title' value={post.title} onChange={handleChange} required></input>
                <textarea name='content' placeholder='Content' value={post.content} onChange={handleChange} required></textarea>
                <input type='text' name='category' placeholder='Category' value={post.category} onChange={handleChange}></input>
                <input type='file' name='imageFile' onChange={handleImageUpload}></input>
                {post.image && <img src={`http://localhost:8080${post.image}`} alt='preview' width={100} />}
                <input type='text' name='author' placeholder='Author' value={post.author} onChange={handleChange}></input>
                <input type='date' name='date' value={post.date} onChange={handleChange}></input>
                <input type='text' name='readTime' placeholder='Read Time' value={post.readTime} onChange={handleChange}></input>
                <button type='submit'>Create Post</button>
            </form>
        </div>
    );
};

export default CreatePost;


