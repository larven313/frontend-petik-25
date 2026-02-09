import { NavLink, useParams } from "react-router-dom";
import MyNavbar from "../../components/MyNavbar/MyNavbar";
import { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../../components/Footer/Footer";
import {
  Card,
  CardBody,
  CardText,
  CardTitle,
  Col,
  Container,
  ListGroup,
  ListGroupItem,
  Row,
} from "reactstrap";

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
      <Container className="mt-4 mb-5">
        <Row className="justify-content-center">
          <Col md="8">
            <Card className="mb-4 shadow-sm">
              <CardBody>
                <CardTitle tag="h3">{post.title}</CardTitle>

                <CardText className="text-muted">{post.body}</CardText>
              </CardBody>
            </Card>
          </Col>
        </Row>
        <h4>Komentar</h4>
        <ListGroup>
          {comments
            .filter((comment) => comment.postId === Number(id))
            .map((comment) => (
              <ListGroupItem key={comment.id} className="mb-2">
                <b>{comment.name}</b>
                <p className="text-muted small">{comment.email}</p>
                <p>{comment.body}</p>
              </ListGroupItem>
            ))}
        </ListGroup>
      </Container>
    </div>
  );
};

export default DetailBlog;
