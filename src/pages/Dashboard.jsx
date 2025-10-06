import React from "react";
import { Card, Row, Col, Table } from "react-bootstrap";

function Dashboard() {
  return (
    <>
      {/* Summary Cards */}
      <Row className="mb-4">
        <Col xs={6} md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Total Clients</Card.Title>
              <Card.Text>12</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={6} md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Total Projects</Card.Title>
              <Card.Text>8</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={6} md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Total Income</Card.Title>
              <Card.Text>₹ 1,20,000</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={6} md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Total Expenses</Card.Title>
              <Card.Text>₹ 50,000</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Transactions Table */}
      <h5 className="mb-3">Recent Transactions</h5>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Type</th>
            <th>Client</th>
            <th>Project</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Income</td>
            <td>Client 1</td>
            <td>Project A</td>
            <td>₹ 10,000</td>
            <td>06-10-2025</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Expense</td>
            <td>Client 2</td>
            <td>Project B</td>
            <td>₹ 5,000</td>
            <td>05-10-2025</td>
          </tr>
        </tbody>
      </Table>
    </>
  );
}

export default Dashboard;
