package com.blog.blogSite.Controller;
import com.blog.blogSite.Model.BlogPost;
import com.blog.blogSite.Service.BlogPostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.Paths;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "http://localhost:5173")
public class BlogPostController {
    private static final String UPLOAD_DIR = "uploads";
    @Autowired
    private BlogPostService blogPostService;

    @GetMapping
    public List<BlogPost> getAllPosts(){
        return blogPostService.getAllPosts();
    }

    @GetMapping("/{id}")
    public ResponseEntity<BlogPost> getPostById(@PathVariable Long id){
        return blogPostService.getPostById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public BlogPost createPost(@RequestBody BlogPost post){
        return blogPostService.savePost(post);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePost(@PathVariable Long id){
        blogPostService.deletePost(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<BlogPost> updatePost(@PathVariable long id, @RequestBody BlogPost updatedPost) {
        return blogPostService.getPostById(id)
                .map(existingPost -> {
                    existingPost.setTitle(updatedPost.getTitle());
                    existingPost.setContent(updatedPost.getContent());
                    existingPost.setCategory(updatedPost.getCategory());
                    existingPost.setImage(updatedPost.getImage());
                    existingPost.setAuthor(updatedPost.getAuthor());
                    existingPost.setDate(updatedPost.getDate());
                    existingPost.setReadTime(updatedPost.getReadTime());
                    BlogPost savedPost = blogPostService.savePost(existingPost);
                    return ResponseEntity.ok(savedPost);
                }).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/upload-image")
    public ResponseEntity<String> uploadImage(@RequestParam("file") MultipartFile file){
        try{
            String filename = UUID.randomUUID()+"_"+StringUtils.cleanPath(file.getOriginalFilename());
            Path uploadPath = Paths.get(UPLOAD_DIR);
            if(!Files.exists(uploadPath)){
                Files.createDirectories(uploadPath);
            }
            Path filePath = uploadPath.resolve(filename);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
            return ResponseEntity.ok("/uploads/"+filename);
        }catch (Exception e){
            return ResponseEntity.status(500).body("Image upload failed " + e.getMessage());
        }
    }
}

