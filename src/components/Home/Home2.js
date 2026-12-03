
import {
  AiFillGithub,
  AiFillInstagram,
  AiFillStar,
} from "react-icons/ai";
import { Col, Container, Row } from "react-bootstrap";

import { CgGitFork } from "react-icons/cg";
import { FaLinkedinIn } from "react-icons/fa";
import React from "react";
import Tilt from "react-parallax-tilt";
import myImg from "../../Assets/avatar.svg";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple">INTRODUCE</span> MYSELF
            </h1>

            <p className="home-about-body">
              I am a passionate <b className="purple">Full Stack Developer</b>
              {" "}with 1.10+ years of professional experience building
              scalable and maintainable web applications.

              <br />
              <br />

              I work with technologies like
              <i>
                <b className="purple">
                  {" "}Java, Spring Boot, Spring Security, ReactJS,
                  JavaScript, PostgreSQL, and Hibernate.
                </b>
              </i>

              <br />
              <br />

              Currently, I am working as a
              <b className="purple"> Software Developer </b>
              at TechBulls SoftTech Private Limited, where I develop
              REST APIs, implement application security, work on
              Spring Boot migrations, and integrate AWS S3.

              <br />
              <br />

              I also have hands-on experience with
              <b className="purple">
                {" "}Spring Boot modernization, REST API security,
                Role-Based Access Control (RBAC), and vulnerability remediation.
              </b>

              <br />
              <br />

              My areas of interest include
              <b className="purple">
                {" "}Full Stack Development, Cloud Technologies,
                and Backend Engineering.
              </b>

              <br />
              <br />

              I enjoy building responsive user interfaces using
              <b className="purple"> ReactJS </b>
              and developing secure, efficient backend applications
              using
              <b className="purple"> Java and Spring Boot.</b>
            </p>
          </Col>

          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>

        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>

            <p>
              Feel free to <span className="purple">connect</span> with me
            </p>

            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/lahumisal-code"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/lahu-misal-1a426726b"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.instagram.com/lahu_misal_1011"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.naukri.com/mnjuser/profile?id=&altresid"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillStar />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.hackerrank.com/profile/lahumisal402"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <CgGitFork />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
