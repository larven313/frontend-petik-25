import { useEffect, useState } from "react";
import Search from "../Search/Search";
import axios from "axios";
import { NavLink } from "react-router-dom";

// eslint-disable-next-line react/prop-types
const Article = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPost, setFilteredPost] = useState(posts);
  const [postTotal, setPostTotal] = useState(posts.length);
  const [authors, setAuthors] = useState([]);

  // useEffect(() => {
  // // sideffect: contoh untuk pengambilan data
  // console.log("Komponen dipasang atau data berubah");
  // return () => {
  //   // cleanup: membersihkan efek
  //   console.log("Membersihkan sebelum komponen dilepas");
  // };
  // setFilteredPost(posts);
  // setPostTotal(posts.length);

  // }, [filteredPost]);
  // efek berjalan jika data pada array berubah, jika array kosong
  // maka hanya berjalan sekali saat komponen pertama kali dimuat(mount)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postsResponse = await axios.get(
          "https://jsonplaceholder.typicode.com/posts",
        );
        const usersResponse = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
        );

        console.log(usersResponse);

        setFilteredPost(postsResponse.data);
        setPostTotal(postsResponse.data.length);
        setPosts(postsResponse.data);
        setAuthors(usersResponse.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const onChangeSearch = (searchTerm) => {
    const filteredData = posts.filter((post) => {
      return post.title.toLowerCase().includes(searchTerm.toLowerCase());
    });
    setFilteredPost(filteredData);
    setPostTotal(filteredData.length);
  };

  return (
    <div>
      <Search totalPost={postTotal} onSearchChange={onChangeSearch} />
      {filteredPost.map((post, index) => {
        const author = authors.find((user) => user.id == post.userId);

        return (
          <div key={index}>
            <NavLink to={`/posts/${post.id}`}>
              <h3>{post.title}</h3>
            </NavLink>
            <small>
              - Author: <b>{author ? author.name : "Unknow"}</b> , {post.author}{" "}
              Date: {post.date}, tags: {post.tags}
            </small>
          </div>
        );
      })}
    </div>
  );
};

export default Article;
