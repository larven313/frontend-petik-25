import Article from "../../components/Article/Article";
import Navbar from "../../components/Navbar/Navbar";
import posts from "../../posts.json";

const Blogs = () => {
  return (
    <div>
      <Navbar />
      <h1>Daftar Artikel</h1>
      <Article posts={posts} />
    </div>
  );
};

export default Blogs;
