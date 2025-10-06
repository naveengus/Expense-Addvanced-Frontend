import React from "react";
import { Form, Button, Card, Container, Row, Col } from "react-bootstrap";

function AddClient() {
  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center vh-100 bg-light"
    >
      <Row className="w-100 justify-content-center">
        <Col xs={10} sm={8} md={6} lg={4}>
          <Card className="shadow-lg border-0 rounded-4">
            <Card.Body className="p-4">
              <h3 className="text-center mb-4 fw-bold text-primary">
                Add Client 🧾
              </h3>

              <Form>
                <Form.Group controlId="formClientName" className="mb-3">
                  <Form.Label>Client Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter client name"
                    required
                  />
                </Form.Group>

                <Form.Group controlId="formProjectName" className="mb-3">
                  <Form.Label>Project Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter project name"
                    required
                  />
                </Form.Group>

                <Form.Group controlId="formClientNumber" className="mb-3">
                  <Form.Label>Client Number</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter client contact number"
                    required
                  />
                </Form.Group>

                <Form.Group controlId="formClientEmail" className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter client email" />
                </Form.Group>

                <Form.Group controlId="formDescription" className="mb-3">
                  <Form.Label>Project Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Enter project details"
                  />
                </Form.Group>

                <Button
                  variant="primary"
                  type="submit"
                  className="w-100 rounded-pill"
                >
                  Add Client
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AddClient;
