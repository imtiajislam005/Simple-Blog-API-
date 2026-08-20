const express = require('express');
const app = express();
const PORT = 3000;

// Middleware for parsing JSON body
app.use(express.json());

// 4. Custom Logger Middleware
const requestLogger = (req, res, next) => {
    console.log(`Request received: ${req.method} ${req.url}`);
    next();
};

// Middleware to log incoming requests
app.use(requestLogger);

// In-memory data store 
let blogs = [];
let nextId = 1;

// 2. API Endpoints

// Create Blog: POST /api/blogs
app.post('/api/blogs', (req, res) => {
    const { title, description, author } = req.body;

    if (!title || !description || !author) {
        return res.status(400).json({
            success: false,
            message: "Title, description, and author are required",
            data: null
        });
    }

    const newBlog = {
        id: nextId++,
        title,
        description,
        author
    };

    blogs.push(newBlog);

    res.status(201).json({
        success: true,
        message: "Blog created successfully",
        data: newBlog
    });
});

// Get All Blogs: GET /api/blogs
app.get('/api/blogs', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Blogs fetched successfully",
        data: blogs
    });
});

// Get Single Blog: GET /api/blogs/:id
app.get('/api/blogs/:id', (req, res) => {
    const blogId = parseInt(req.params.id);
    const blog = blogs.find(singleBlog => singleBlog.id === blogId);

    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found",
            data: null
        });
    }

    res.status(200).json({
        success: true,
        message: "Blog fetched successfully",
        data: blog
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});