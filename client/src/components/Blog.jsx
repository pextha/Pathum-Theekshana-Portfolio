import React from 'react';
import './Blog.css';

const blogs = [
    {
        id: 1,
        category: 'UI/UX Design',
        title: 'Conducting in-depth research and usability testing',
        image: 'https://images.unsplash.com/photo-1557804506-669a67a656a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        readTime: '5 min read'
    },
    {
        id: 2,
        category: 'Design Trends',
        title: 'Analyzing Creative strategies and visual Identities',
        image: 'https://images.unsplash.com/photo-1558655146-d09347e0af6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        readTime: '3 min read'
    },
    {
        id: 3,
        category: 'Innovation',
        title: 'Providing expert advice on UI strategy.',
        image: 'https://images.unsplash.com/photo-1614850977823-7fa5c28258dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        readTime: '6 min read'
    }
];

const Blog = () => {
    return (
        <section id="blog" className="blog container">
            <div className="blog-head">
                <span className="section-tag">• Blog</span>
                <h2 className="section-title">Design Insights & Trends</h2>
            </div>

            <div className="blog-grid">
                {blogs.map(blog => (
                    <div key={blog.id} className="blog-card">
                        <div className="blog-img-container">
                            <img src={blog.image} alt={blog.title} />
                            <div className="blog-tag">{blog.category}</div>
                        </div>
                        <div className="blog-info">
                            <span className="read-time">{blog.readTime}</span>
                            <h3 className="blog-title">{blog.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Blog;
