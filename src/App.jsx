import React, { useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("Draft");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  const savePost = () => {
    if (!title || !content) {
      alert("Fill all fields");
      return;
    }

    if (editId !== null) {
      setPosts(
        posts.map((post) =>
          post.id === editId
            ? { ...post, title, content, status }
            : post
        )
      );
      setEditId(null);
    } else {
      setPosts([
        ...posts,
        {
          id: Date.now(),
          title,
          content,
          status,
        },
      ]);
    }

    setTitle("");
    setContent("");
    setStatus("Draft");
  };

  const editPost = (post) => {
    setTitle(post.title);
    setContent(post.content);
    setStatus(post.status);
    setEditId(post.id);
  };

  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
    setSelectedPost(null);
  };

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Content Creator Blog Manager</h1>

      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write Blog..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Draft</option>
        <option>Published</option>
      </select>

      <button onClick={savePost}>
        {editId ? "Update" : "Create"}
      </button>

      <hr />

      <input
        type="text"
        placeholder="Search Blog..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Blog Posts</h2>

      {filteredPosts.map((post) => (
        <div className="card" key={post.id}>
          <h3>{post.title}</h3>
          <p>Status: {post.status}</p>

          <button onClick={() => setSelectedPost(post)}>
            View
          </button>

          <button onClick={() => editPost(post)}>
            Edit
          </button>

          <button onClick={() => deletePost(post.id)}>
            Delete
          </button>
        </div>
      ))}

      {selectedPost && (
        <div className="details">
          <h2>{selectedPost.title}</h2>
          <p>{selectedPost.content}</p>
          <p>
            <b>Status:</b> {selectedPost.status}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;