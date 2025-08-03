import React, {useEffect, useState} from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import './EditPost.css';

const EditPost = () =>{
    const {id} = useParams();
    const navigate = useNavigate();
    const[formData, setFormData] = useState({
        title :"",
        content :"",
        category: "",
        image : "",
        author: "",
        date :"",
        readTime :""
    });

    useEffect(() =>{
        axios.get(`http://localhost:8080/api/posts/${id}`)
        .then(res => setFormData (res.data))
        .catch(err => console.error(err));
    }, [id]);

    const handleChange =(e) =>{
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit=(e) =>{
        e.preventDefault();
        axios.put(`http://localhost:8080/api/posts/${id}`, formData)
        .then(() => navigate("/"))
        .catch(err => console.error(err));

    };

    return(
        <div className="edit-post-container">
            <h2>Edit Blog Post</h2>
            <form onSubmit={handleSubmit} className="edit-post-form">
                <label>Title</label>
                <input name="title" value={formData.title} onChange={handleChange} placeholder="Title"></input>
                <label>Author</label>
                <input name="author" value={formData.author} onChange={handleChange} placeholder="Author"></input>
                <label>Category</label>
                <input name="category" value={formData.category} onChange={handleChange} placeholder="Category"></input>
                <label>Date</label>
                <input name="date" value={formData.date} onChange={handleChange} placeholder="Date"></input>
                <label>Read TIme</label>
                <input name="readTime" value={formData.readTime} onChange={handleChange} placeholder="Read TIme"></input>
                <label>Image</label>
                <input name="image" value={formData.image} onChange={handleChange} placeholder="Image URL"></input>
                <label>Content</label>
                <textarea name="content" value={formData.content} onChange={handleChange} placeholder="Content"></textarea>
                <button type="submit">Update Post</button>
            </form>
        </div>
        
    );
};

export default EditPost;