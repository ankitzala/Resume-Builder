// File: Upgrade.jsx
import React from "react";
import { Card, Table, Container, Row, Col, Button } from "react-bootstrap";

function Upgrade() {
  return (
    <Container fluid>
      <Row className="justify-content-center">
        <Col md="8">
          <Card>
            <div className="header text-center p-4">
              <h4 className="title">Light Bootstrap Dashboard PRO React</h4>
              <p className="category">
                Are you looking for more components? Please check our Premium Version of Light Bootstrap Dashboard React.
              </p>
            </div>
            <Table responsive hover>
              <thead>
                <tr>
                  <th></th>
                  <th className="text-center">Free</th>
                  <th className="text-center">PRO</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Components</td>
                  <td>16</td>
                  <td>115+</td>
                </tr>
                <tr>
                  <td>Plugins</td>
                  <td>4</td>
                  <td>14+</td>
                </tr>
                <tr>
                  <td>Example Pages</td>
                  <td>4</td>
                  <td>22+</td>
                </tr>
                <tr>
                  <td>Documentation</td>
                  <td><i className="fas fa-times text-danger" /></td>
                  <td><i className="fas fa-check text-success" /></td>
                </tr>
                <tr>
                  <td>SASS Files</td>
                  <td><i className="fas fa-times text-danger" /></td>
                  <td><i className="fas fa-check text-success" /></td>
                </tr>
                <tr>
                  <td>Login/Register/Lock Pages</td>
                  <td><i className="fas fa-times text-danger" /></td>
                  <td><i className="fas fa-check text-success" /></td>
                </tr>
                <tr>
                  <td>Premium Support</td>
                  <td><i className="fas fa-times text-danger" /></td>
                  <td><i className="fas fa-check text-success" /></td>
                </tr>
                <tr>
                  <td></td>
                  <td>Free</td>
                  <td>Just $49</td>
                </tr>
                <tr className="last-row">
                  <td></td>
                  <td>
                    <Button
                      className="btn-round btn-fill"
                      variant="secondary"
                      disabled
                    >
                      Current Version
                    </Button>
                  </td>
                  <td>
                    <Button
                      className="btn-round btn-fill"
                      href="http://www.creative-tim.com/product/light-bootstrap-dashboard-pro-react/?ref=lbdrupgrade"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="info"
                    >
                      Upgrade to PRO
                    </Button>
                  </td>
                </tr>
              </tbody>
            </Table>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Upgrade;
