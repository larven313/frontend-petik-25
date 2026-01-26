import { useParams } from "react-router-dom";
import MyNavbar from "../../components/MyNavbar/MyNavbar";
import { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../../components/Footer/Footer";

const DetailBlog = () => {
  const [post, setPost] = useState("");
  const [comments, setComments] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postResponse = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
        );
        const commentsResponse = await axios.get(
          `https://jsonplaceholder.typicode.com/comments`,
        );

        setComments(commentsResponse.data);
        setPost(postResponse.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [id]);
  return (
    <div>
      <MyNavbar />
      <h1>Detail Blog</h1>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <hr />
      <h4>Komentar</h4>
      {comments
        .filter((comment) => comment.postId === Number(id))
        .map((comment) => (
          <div
            key={comment.id}
            style={{ border: "1px solid grey", margin: "6px", padding: "6px" }}
          >
            <b>{comment.name}</b>
            <p>{comment.email}</p>
            <p>{comment.body}</p>
          </div>
        ))}
      <Footer />
    </div>
  );
};

export default DetailBlog;
