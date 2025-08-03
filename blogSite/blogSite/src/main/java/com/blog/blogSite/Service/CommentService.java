package com.blog.blogSite.Service;

import com.blog.blogSite.Model.Comment;
import com.blog.blogSite.Repository.CommentRepository;
import lombok.experimental.PackagePrivate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommentService {
    @Autowired
    private CommentRepository commentRepo;
    public List<Comment> getCommentsByPostId(Long postId) {
        return commentRepo.findByPostId(postId);
    }

    public Comment saveComment(Comment comment) {
        return commentRepo.save(comment);
    }
}
