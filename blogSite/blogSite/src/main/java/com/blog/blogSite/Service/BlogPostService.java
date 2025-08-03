package com.blog.blogSite.Service;

import com.blog.blogSite.Model.BlogPost;
import com.blog.blogSite.Repository.BlogPostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BlogPostService {
    @Autowired
    private BlogPostRepository blogPostrepo;

    public List<BlogPost> getAllPosts(){
        return blogPostrepo.findAll();
    }

    public Optional<BlogPost> getPostById(Long id){
        return blogPostrepo.findById(id);
    }

    public BlogPost savePost(BlogPost post){
        return blogPostrepo.save(post);
    }

    public void deletePost(Long id){
         blogPostrepo.deleteById(id);
    }
}
