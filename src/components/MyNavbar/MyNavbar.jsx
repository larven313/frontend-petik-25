import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, NavLink } from "react-router-dom";
import "./MyNavbar.css";

function MyNavbar() {
  return (
    <>
      <Navbar bg="primary" data-bs-theme="dark" className="py-3">
        <Container>
          <Navbar.Brand>
            <Link to={"/"}>PeTIK Blog</Link>
          </Navbar.Brand>
          <Nav className="ms-auto nav-menu">
            <NavLink
              to={"/"}
              className={`nav-item mx-2 ${({ isActive }) => (isActive ? "active" : "")}`}
            >
              Home
            </NavLink>
            <NavLink
              to={"/posts"}
              className={`nav-item mx-2 ${({ isActive }) => (isActive ? "active" : "")}`}
            >
              Posts
            </NavLink>
            <NavLink
              to={"/news"}
              className={`nav-item mx-2 ${({ isActive }) => (isActive ? "active" : "")}`}
            >
              News
            </NavLink>
            <NavLink
              to={"/about"}
              className={`nav-item mx-2 ${({ isActive }) => (isActive ? "active" : "")}`}
            >
              About
            </NavLink>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}

export default MyNavbar;
