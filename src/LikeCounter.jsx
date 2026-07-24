import { useState } from "react";

function LikeCounter() {
  const [likeCount, setLikeCount] = useState(0);

  const handleLike = () => {
    setLikeCount(likeCount + 1);
  };

  const handleUnlike = () => {
    if (likeCount > 0) {
      setLikeCount(likeCount - 1);
    }
  };

  const handleReset = () => {
    setLikeCount(0);
  };

  return (
    <div>
      <h2>Like Counter</h2>
      <p>Likes: {likeCount}</p>

      <button onClick={handleLike}>Like</button>
      <button onClick={handleUnlike}>Unlike</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default LikeCounter;