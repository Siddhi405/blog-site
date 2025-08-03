export const blogPosts = [
  {
    id: 1,
    title: "Getting Started with React",
    excerpt: "Learn the basics of React and how to create your first component.",
    content: "This is the full content of the blog post about React. It would include detailed information about React fundamentals, JSX syntax, components, props, and state management. The post would walk through setting up a React project and building a simple application.",
    category: "Technology", 
    date: "May 15, 2024",
    author: "Jane Doe",
    readTime: "5 min read",
    image: "https://via.placeholder.com/300x200?text=React"
  },
  {
    id: 2,
    title: "Modern CSS Techniques",
    excerpt: "Explore advanced CSS techniques for modern web development.",
    content: "This post covers modern CSS techniques including Flexbox, Grid, CSS Variables, and animations. We'll look at how these features can help create responsive layouts without relying on frameworks. Practical examples will demonstrate each concept.",
    category: "Web Development",
    date: "June 2, 2024",
    author: "John Smith",
    readTime: "7 min read",
    image: "https://via.placeholder.com/300x200?text=CSS"
  },
  {
    id: 3,
    title: "JavaScript ES6 Features",
    excerpt: "Essential ES6 features every developer should know.",
    content: "This comprehensive guide covers all the important ES6 features including arrow functions, template literals, destructuring, spread/rest operators, classes, modules, and more. Each feature is explained with clear examples and use cases.",
    category: "JavaScript",
    date: "June 10, 2024",
    author: "Alex Johnson",
    readTime: "8 min read",
    image: "https://via.placeholder.com/300x200?text=JavaScript"
  }
];

export const comments = [
  {
    id: 1,
    postId: 1,
    name: "Mike",
    email: "mike@example.com",
    content: "Great introduction to React! Very helpful for beginners.",
    date: "May 16, 2024"
  },
  {
    id: 2,
    postId: 1,
    name: "Sarah",
    email: "sarah@example.com",
    content: "Could you add more examples of state management?",
    date: "May 17, 2024"
  }
];