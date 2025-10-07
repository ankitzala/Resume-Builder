// File: Typography.jsx
import React from "react";
import { Card, Container, Row, Col } from "react-bootstrap";

function Typography() {
  return (
    <>
      <Container fluid>
        <Row>
          <Col md="12">
            <Card>
              <Card.Header>
                <Card.Title as="h4">Light Bootstrap Table Heading</Card.Title>
                <p className="card-category">Created using Montserrat Font Family</p>
              </Card.Header>
              <Card.Body>
                <div className="typography-line mb-4">
                  <h1>
                    <span>Header 1</span> The Life of Light Bootstrap Dashboard React
                  </h1>
                </div>
                <div className="typography-line mb-4">
                  <h2>
                    <span>Header 2</span> The Life of Light Bootstrap Dashboard React
                  </h2>
                </div>
                <div className="typography-line mb-4">
                  <h3>
                    <span>Header 3</span> The Life of Light Bootstrap Dashboard React
                  </h3>
                </div>
                <div className="typography-line mb-4">
                  <h4>
                    <span>Header 4</span> The Life of Light Bootstrap Dashboard React
                  </h4>
                </div>
                <div className="typography-line mb-4">
                  <h5>
                    <span>Header 5</span> The Life of Light Bootstrap Dashboard React
                  </h5>
                </div>
                <div className="typography-line mb-4">
                  <h6>
                    <span>Header 6</span> The Life of Light Bootstrap Dashboard React
                  </h6>
                </div>
                <div className="typography-line mb-4">
                  <p>
                    <span>Paragraph</span> I will be the leader of a company that ends up
                    being worth billions of dollars, because I got the answers. I
                    understand culture. I am the nucleus. I think that’s a responsibility
                    that I have, to push possibilities, to show people, this is the level
                    that things could be at.
                  </p>
                </div>
                <div className="typography-line mb-4">
                  <span>Quote</span>
                  <blockquote>
                    <p className="blockquote blockquote-primary">
                      "I will be the leader of a company that ends up being worth billions of
                      dollars, because I got the answers. I understand culture. I am the nucleus.
                      I think that’s a responsibility that I have, to push possibilities, to show
                      people, this is the level that things could be at."
                      <br />
                      <br />
                      <small>- Noaa</small>
                    </p>
                  </blockquote>
                </div>
                {[
                  { label: "Muted Text", className: "text-muted" },
                  { label: "Primary Text", className: "text-primary" },
                  { label: "Info Text", className: "text-info" },
                  { label: "Success Text", className: "text-success" },
                  { label: "Warning Text", className: "text-warning" },
                  { label: "Danger Text", className: "text-danger" },
                ].map(({ label, className }) => (
                  <div key={label} className="typography-line mb-4">
                    <span>{label}</span>
                    <p className={className}>
                      I will be the leader of a company that ends up being worth billions of dollars,
                      because I got the answers...
                    </p>
                  </div>
                ))}
                <div className="typography-line mb-4">
                  <h2>
                    <span>Small Tag</span> Header with small subtitle <br />
                    <small>Use "small" tag for the headers</small>
                  </h2>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Typography;
