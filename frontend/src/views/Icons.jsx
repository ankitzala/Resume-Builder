// File: Icons.jsx
import React from "react";
import { Card, Container, Row, Col } from "react-bootstrap";

function Icons() {
  // Array of icon objects for reuse and rendering
  const icons = [
    "nc-air-baloon",
    "nc-album-2",
    "nc-alien-33",
    "nc-align-center",
    "nc-align-left-2",
    "nc-ambulance",
    "nc-android",
    "nc-app",
    "nc-apple",
    "nc-atom",
    "nc-attach-87",
    "nc-audio-92",
    "nc-backpack",
    "nc-badge",
    "nc-bag",
    "nc-bank",
    "nc-battery-81",
    "nc-bell-55",
    "nc-bold",
    "nc-bulb-63",
    "nc-bullet-list-67",
    "nc-bus-front-12",
    "nc-button-pause",
    "nc-button-play",
    "nc-button-power",
    "nc-camera-20",
    "nc-caps-small",
    "nc-cart-simple",
    "nc-cctv",
    "nc-chart-bar-32",
    "nc-chart-pie-35",
    "nc-chart-pie-36",
    "nc-chart",
    "nc-chat-round",
    "nc-check-2",
    "nc-circle-09",
    "nc-circle",
    "nc-cloud-download-93",
    "nc-cloud-upload-94",
    "nc-compass-05",
    "nc-controller-modern",
    "nc-credit-card",
    "nc-delivery-fast",
    "nc-email-83",
    "nc-email-85",
    "nc-explore-2",
    "nc-fav-remove",
    "nc-favourite-28",
    "nc-globe-2",
    "nc-grid-45",
    "nc-headphones-2",
    "nc-html5",
    "nc-istanbul",
    "nc-key-25",
    "nc-layers-3",
    "nc-light-3",
    "nc-lock-circle-open",
    "nc-map-big",
    "nc-mobile",
    "nc-money-coins",
    "nc-note-03",
    "nc-notes",
    "nc-notification-70",
    "nc-palette",
    "nc-paper-2",
    "nc-pin-3",
    "nc-planet",
    "nc-preferences-circle-rotate",
    "nc-puzzle-10",
    "nc-quote",
    "nc-refresh-02",
    "nc-ruler-pencil",
    "nc-satisfied",
    "nc-scissors",
    "nc-send",
    "nc-settings-90",
    "nc-settings-gear-64",
    "nc-settings-tool-66",
    "nc-simple-add",
    "nc-simple-delete",
    "nc-simple-remove",
    "nc-single-02",
    "nc-single-copy-04",
    "nc-spaceship",
    "nc-square-pin",
    "nc-stre-down",
    "nc-stre-left",
    "nc-stre-right",
    "nc-stre-up",
    "nc-sun-fog-29",
    "nc-support-17",
    "nc-tablet-2",
    "nc-tag-content",
    "nc-tap-01",
    "nc-time-alarm",
    "nc-tv-2",
    "nc-umbrella-13",
    "nc-vector",
    "nc-watch-time",
    "nc-zoom-split",
  ];

  return (
    <>
      <Container fluid>
        <Row>
          <Col md="12">
            <Card>
              <Card.Header>
                <Card.Title as="h4">100 Awesome Nucleo Icons</Card.Title>
                <p className="card-category">
                  Handcrafted by our friends from{" "}
                  <a href="https://nucleoapp.com/?ref=1712" target="_blank" rel="noreferrer">
                    NucleoApp
                  </a>
                </p>
              </Card.Header>
              <Card.Body className="all-icons">
                <Row>
                  {icons.map((icon) => (
                    <Col
                      className="font-icon-list mb-4"
                      lg="2"
                      md="3"
                      sm="4"
                      xs="6"
                      key={icon}
                    >
                      <div className="font-icon-detail text-center">
                        <i className={`nc-icon ${icon}`} style={{ fontSize: 28 }}></i>
                        <p style={{ wordBreak: "break-word", fontSize: 12 }}>{icon}</p>
                      </div>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Icons;
