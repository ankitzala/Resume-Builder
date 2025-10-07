// File: Notifications.jsx
import React, { useState, useRef } from "react";
import NotificationAlert from "react-notification-alert";
import {
  Alert,
  Button,
  Card,
  Modal,
  Container,
  Row,
  Col,
} from "react-bootstrap";

function Notifications() {
  const [showModal, setShowModal] = useState(false);
  const notificationAlertRef = useRef(null);

  const notify = (place) => {
    const colors = ["primary", "success", "danger", "warning", "info"];
    const color = colors[Math.floor(Math.random() * colors.length)];

    const options = {
      place: place,
      message: (
        <div>
          <div>
            Welcome to <b>Light Bootstrap Dashboard React</b> - a beautiful
            freebie for every web developer.
          </div>
        </div>
      ),
      type: color,
      icon: "nc-icon nc-bell-55",
      autoDismiss: 7,
    };

    notificationAlertRef.current.notificationAlert(options);
  };

  return (
    <>
      <div className="rna-container">
        <NotificationAlert ref={notificationAlertRef} />
      </div>
      <Container fluid>
        <Card>
          <Card.Header>
            <Card.Title as="h4">Notifications</Card.Title>
            <p className="card-category">
              Handcrafted by our friend and colleague{" "}
              <a
                href="https://github.com/EINazare"
                target="_blank"
                rel="noopener noreferrer"
              >
                Nazare Emanuel-Ioan
              </a>
              . Please checkout the{" "}
              <a
                href="https://github.com/creativetimofficial/react-notification-alert"
                target="_blank"
                rel="noopener noreferrer"
              >
                full documentation.
              </a>
            </p>
          </Card.Header>
          <Card.Body>
            <Row>
              <Col md="6">
                <h5>
                  <small>Notifications Style</small>
                </h5>
                <Alert variant="info">This is a plain notification</Alert>
                <Alert variant="info" dismissible>
                  This is a notification with close button.
                </Alert>
                <Alert variant="info" dismissible>
                  <span className="nc-icon nc-bell-55 me-2" />
                  This is a notification with close button and icon.
                </Alert>
                <Alert variant="info" dismissible>
                  <span className="nc-icon nc-bell-55 me-2" />
                  This is a notification with close button and icon and have
                  many lines. You can see that the icon and the close button
                  are always vertically aligned. This is a beautiful notification.
                  So you don't have to worry about the style.
                </Alert>
              </Col>
              <Col md="6">
                <h5>
                  <small>Notification States</small>
                </h5>
                <Alert variant="primary" dismissible>
                  <b>Primary -</b> This is a regular notification made with ".alert-primary"
                </Alert>
                <Alert variant="info" dismissible>
                  <b>Info -</b> This is a regular notification made with ".alert-info"
                </Alert>
                <Alert variant="success" dismissible>
                  <b>Success -</b> This is a regular notification made with ".alert-success"
                </Alert>
                <Alert variant="warning" dismissible>
                  <b>Warning -</b> This is a regular notification made with ".alert-warning"
                </Alert>
                <Alert variant="danger" dismissible>
                  <b>Danger -</b> This is a regular notification made with ".alert-danger"
                </Alert>
              </Col>
            </Row>

            <div className="my-4 text-center">
              <h4>Notifications Places</h4>
              <p className="card-category">
                <small>Click to view notifications</small>
              </p>
              <Row className="justify-content-center g-2">
                <Col xs="auto">
                  <Button variant="secondary" onClick={() => notify("tl")}>
                    Top Left
                  </Button>
                </Col>
                <Col xs="auto">
                  <Button variant="secondary" onClick={() => notify("tc")}>
                    Top Center
                  </Button>
                </Col>
                <Col xs="auto">
                  <Button variant="secondary" onClick={() => notify("tr")}>
                    Top Right
                  </Button>
                </Col>
              </Row>
              <Row className="justify-content-center g-2 mt-2">
                <Col xs="auto">
                  <Button variant="secondary" onClick={() => notify("bl")}>
                    Bottom Left
                  </Button>
                </Col>
                <Col xs="auto">
                  <Button variant="secondary" onClick={() => notify("bc")}>
                    Bottom Center
                  </Button>
                </Col>
                <Col xs="auto">
                  <Button variant="secondary" onClick={() => notify("br")}>
                    Bottom Right
                  </Button>
                </Col>
              </Row>
            </div>

            <Row className="text-center">
              <Col md="12">
                <h4 className="title">Modal</h4>
                <Button
                  className="btn-fill btn-wd"
                  variant="info"
                  onClick={() => setShowModal(true)}
                >
                  Launch Modal Mini
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>
        {/* Mini Modal */}
        <Modal
          className="modal-mini modal-primary"
          show={showModal}
          onHide={() => setShowModal(false)}
        >
          <Modal.Header className="justify-content-center">
            <div className="modal-profile">
              <i className="nc-icon nc-bulb-63"></i>
            </div>
          </Modal.Header>
          <Modal.Body className="text-center">
            <p>Always have an access to your profile</p>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="link"
              onClick={() => setShowModal(false)}
            >
              Back
            </Button>
            <Button
              variant="link"
              onClick={() => setShowModal(false)}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
        {/* End Modal */}
      </Container>
    </>
  );
}

export default Notifications;
