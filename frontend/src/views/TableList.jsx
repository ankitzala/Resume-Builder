// File: TableList.jsx
import React from "react";
import { Card, Table, Container, Row, Col } from "react-bootstrap";

function TableList() {
  // Sample table data for reuse
  const tableData = [
    { id: 1, name: "Dakota Rice", salary: "$36,738", country: "Niger", city: "Oud-Turnhout" },
    { id: 2, name: "Minerva Hooper", salary: "$23,789", country: "Curaçao", city: "Sinaai-Waas" },
    { id: 3, name: "Sage Rodriguez", salary: "$56,142", country: "Netherlands", city: "Baileux" },
    { id: 4, name: "Philip Chaney", salary: "$38,735", country: "Korea, South", city: "Overland Park" },
    { id: 5, name: "Doris Greene", salary: "$63,542", country: "Malawi", city: "Feldkirchen in Kärnten" },
    { id: 6, name: "Mason Porter", salary: "$78,615", country: "Chile", city: "Gloucester" },
  ];

  const renderRows = () =>
    tableData.map(({ id, name, salary, country, city }) => (
      <tr key={id}>
        <td>{id}</td>
        <td>{name}</td>
        <td>{salary}</td>
        <td>{country}</td>
        <td>{city}</td>
      </tr>
    ));

  return (
    <>
      <Container fluid>
        <Row>
          <Col md="12">
            <Card className="striped-table-with-hover">
              <Card.Header>
                <Card.Title as="h4">Striped Table with Hover</Card.Title>
                <p className="card-category">Here is a subtitle for this table</p>
              </Card.Header>
              <Card.Body className="table-full-width table-responsive px-0">
                <Table striped hover>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Salary</th>
                      <th>Country</th>
                      <th>City</th>
                    </tr>
                  </thead>
                  <tbody>{renderRows()}</tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          <Col md="12" className="mt-4">
            <Card className="card-plain table-plain-bg">
              <Card.Header>
                <Card.Title as="h4">Table on Plain Background</Card.Title>
                <p className="card-category">Here is a subtitle for this table</p>
              </Card.Header>
              <Card.Body className="table-full-width table-responsive px-0">
                <Table hover>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Salary</th>
                      <th>Country</th>
                      <th>City</th>
                    </tr>
                  </thead>
                  <tbody>{renderRows()}</tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default TableList;
