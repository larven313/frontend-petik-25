import { Container } from "react-bootstrap";
import Footer from "../../components/Footer/Footer";
import MyNavbar from "../../components/MyNavbar/MyNavbar";

const About = () => {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <MyNavbar />
      <Container className="flex-fill">
        <h1>About PeTIK Blog</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas
          dignissimos saepe modi magni amet illum id neque vero ullam? Dicta
          voluptatum quas ipsa esse suscipit, magnam laborum accusamus porro
          quisquam!
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellat
          neque quisquam itaque, nam excepturi iste veritatis quas ab placeat
          dignissimos beatae quibusdam, dolores similique facere praesentium, ut
          quaerat quos. Illo!
        </p>
      </Container>
      <Footer />
    </div>
  );
};

export default About;
