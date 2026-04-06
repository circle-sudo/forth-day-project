import { useState } from "react";

function PostList() {
  const [posts, setPosts] = useState(["글1", "글2", "글3"]);

  return (
    <div>
      <button onClick={() => setPosts([...posts, "새 글"])}>
        글 추가
      </button>
    <ul>
      {posts.length > 0 ? (
        posts.map((p, idx) => <li key={idx}>{p}</li>)
      ) : (
        <p>데이터가 없습니다.</p>
      )}
    </ul>
    </div>
  );
};

export default PostList;