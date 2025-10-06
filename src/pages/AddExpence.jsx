import React from "react";
import { Form, Button, Card, Container, Row, Col } from "react-bootstrap";

function AddExpence() {
  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-start bg-light py-5"
    >
      <Row className="w-100 justify-content-center">
        <Col xs={10} sm={8} md={6} lg={4}>
          <Card className="shadow-lg border-0 rounded-4">
            <Card.Body className="p-4">
              <h3 className="text-center mb-4 fw-bold text-primary">
                Add Expense 💸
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
                  </Form.Select>
                </Form.Group>

                {/* Project Name Dropdown */}
                <Form.Group controlId="formProjectName" className="mb-3">
                  <Form.Label>Project Name</Form.Label>
                  <Form.Select>
                    <option>Select project</option>
                    <option>Project A</option>
                    <option>Project B</option>
                  </Form.Select>
                </Form.Group>

                {/* Category Dropdown */}
                <Form.Group controlId="formCategory" className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Select>
                    <option>Select category</option>
                    <option>Salary</option>
                    <option>Domain</option>
                    <option>Miscellaneous</option>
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
                    rows={2}
                    placeholder="Enter notes"
                  />
                </Form.Group>

                {/* Submit Button */}
                <Button
                  variant="primary"
                  type="submit"
                  className="w-100 rounded-pill"
                >
                  Add Expense
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AddExpence;
