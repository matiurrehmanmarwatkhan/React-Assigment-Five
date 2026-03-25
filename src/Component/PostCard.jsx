import React, { useState } from "react";
import "./PostCard.css";

const PostCard = () => {
  const [likes, setLikes] = useState(0);
  const [comment, setComment] = useState(0);
  const [share, setShare] = useState(0);

  let handleLike = () => {
    setLikes(likes + 1);
  };
  let handleComment = () => {
    setComment(comment + 1);
  };
  let handleShare = () => {
    setShare(share + 1);
  };
  return (
    <div className="postCard">
      <div className="header">
        <h2>Mati Ur Rehman</h2>
        <p>1 min ago</p>
      </div>
      <div className="image">
        <img
          src="https://images.unsplash.com/photo-1541701494587-cb58502866ab"
          alt="post"
        />
      </div>
      <div className="postStates">
        <span>👍 {likes} Likes</span>
        <span>💬 {comment} Comment</span>
        <span>🔗 {share} Share</span>
      </div>
      <div className="postAction">
        <button onClick={handleLike}>👍 Like</button>
        <button onClick={handleComment}>💬 Comment</button>
        <button onClick={handleShare}>🔗 Share</button>
      </div>
    </div>
  );
};

export default PostCard;
