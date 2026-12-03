
import React from "react";
import { Col, Row } from "react-bootstrap";

import {
  FaSlack,
  FaWindows,
  FaCode,
} from "react-icons/fa";

import {
  SiPostman,
  SiEclipseide,
  SiVercel,
} from "react-icons/si";

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>

      <Col xs={4} md={2} className="tech-icons">
        <FaWindows />
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <FaCode />
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <SiPostman />
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <SiEclipseide />
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <FaSlack />
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <SiVercel />
      </Col>

    </Row>
  );
}

export default Toolstack;
