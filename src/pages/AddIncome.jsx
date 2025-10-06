import React from "react";
import { Form, Button, Card, Container, Row, Col } from "react-bootstrap";

function AddIncome() {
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
                Add Income 💰
              </h3>

              <Form>
                {/* Amount */}
                <Form.Group controlId="formAmount" className="mb-3">
                  <Form.Label>Amount</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Enter amount"
                    required
                  />
                </Form.Group>

                {/* Client Name Dropdown */}
                <Form.Group controlId="formClientName" className="mb-3">
                  <Form.Label>Client Name</Form.Label>
                  <Form.Select>
                    <option>Select client</option>
                    <option>Client 1</option>
                    <option>Client 2</option>
                    <option>Client 3</option>
                  </Form.Select>
                </Form.Group>

                {/* Project Name Dropdown */}
                <Form.Group controlId="formProjectName" className="mb-3">
                  <Form.Label>Project Name</Form.Label>
                  <Form.Select>
                    <option>Select project</option>
                    <option>Project A</option>
                    <option>Project B</option>
                    <option>Project C</option>
                  </Form.Select>
                </Form.Group>

                {/* Date */}
                <Form.Group controlId="formDate" className="mb-3">
                  <Form.Label>Date</Form.Label>
                  <Form.Control type="date" required />
                </Form.Group>

                {/* Notes */}
                <Form.Group controlId="formNotes" className="mb-3">
                  <Form.Label>Notes</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Enter any notes"
                  />
                </Form.Group>

                {/* Submit Button */}
                <Button
                  variant="primary"
                  type="submit"
                  className="w-100 rounded-pill"
                >
                  Add Income
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AddIncome;
