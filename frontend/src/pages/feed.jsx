import { useEffect, useState } from "react";
import axios from "axios";
import "../index.css";

const CreatePostForm = ({ user, fetchPosts }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");

  const createPost = async () => {
    if (!text.trim() && !image.trim()) return;
    try {
      await axios.post("/api/posts", {
        authorUsername: user.username,
        userId: user._id,
        text,
        image
      });
      setText("");
      setImage("");
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="create-post-card">
      <textarea
        className="post-textarea"
        placeholder="What's on your mind?"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <input
        className="image-url-input"
        placeholder="Image URL (optional)"
        value={image}
        onChange={e => setImage(e.target.value)}
      />
      <button className="post-btn" onClick={createPost}>Post</button>
    </div>
  );
};

const PostCard = ({ p, user, fetchPosts }) => {
  const [commentText, setCommentText] = useState("");

  const likePost = async () => {
    try {
      await axios.post(`/api/posts/like/${p._id}`, { username: user.username });
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const submitComment = async () => {
    if (!commentText.trim()) return;
    try {
      await axios.post(`/api/posts/comment/${p._id}`, {
        username: user.username,
        text: commentText
      });
      setCommentText("");
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="post-card">
      <h3 className="post-author">@{p.authorUsername || "anonymous"}</h3>
      {p.text && <p className="post-text">{p.text}</p>}
      {p.image && <img className="post-image" src={p.image} alt="post media" />}
      
      <div className="post-actions">
        <button 
          className={`like-btn ${p.likes?.includes(user.username) ? "liked" : ""}`}
          onClick={likePost}
        >
          ❤️ {p.likes?.length || 0} Likes
        </button>
        <span className="comments-count">💬 {p.comments?.length || 0} Comments</span>
      </div>

      <div className="comments-section">
        {p.comments?.map((c, i) => (
          <div key={i} className="comment">
            <strong>{c.username}: </strong><span>{c.text}</span>
          </div>
        ))}
      </div>

      <div className="comment-input-area">
        <input
          className="comment-input"
          placeholder="Write a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submitComment()}
        />
        <button className="comment-submit" onClick={submitComment}>Send</button>
      </div>
    </div>
  );
};

export default function Feed({ user }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const res = await axios.get("/api/posts");
      setPosts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="feed-container">
      <header className="feed-header">
        <h2 className="title">Social Media Feed</h2>
        <span className="welcome">Welcome, {user.username}!</span>
      </header>

      <CreatePostForm user={user} fetchPosts={fetchPosts} />

      {loading ? (
        <div style={{ textAlign: "center", padding: "20px", color: "#65676b" }}>Loading posts... Wait for the server!</div>
      ) : (
        <div className="posts-list">
          {posts.map(p => (
            <PostCard key={p._id} p={p} user={user} fetchPosts={fetchPosts} />
          ))}
        </div>
      )}
    </div>
  );
}