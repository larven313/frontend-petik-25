import { useState } from "react";

// eslint-disable-next-line react/prop-types
const Article = ({ posts = [] }) => {
  const [search, setSearch] = useState("keyword");
  const [filteredPost, setFilteredPost] = useState(posts);

  const handleChangeSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    setSearch(keyword);

    const filteredData = posts.filter((post) => {
      return post.title.toLowerCase().includes(keyword);
    });

    setFilteredPost(filteredData);
  };

  return (
    <div>
      Cari artikel : <input type="text" onChange={handleChangeSearch} />
      <br />
      <small>
        Ditemukan <b>{filteredPost.length}</b> data dengan pencarian kata{" "}
        <b>{search}</b>
      </small>
      {filteredPost.map((post, index) => (
        <div key={index}>
          <h3>{post.title}</h3>
          <small>
            {post.author} - Date: {post.date}, tags: {post.tags}
          </small>
        </div>
      ))}
    </div>
  );
};

export default Article;
