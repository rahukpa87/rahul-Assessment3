import  { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateTables, addMatrix } from "../Redux/reduxSlice/matrixSlice";
import { Container, Row, Col, Form, Button, Table } from "react-bootstrap";

const Matrix = () => {
    const dispatch = useDispatch();
    const { table1, table2, addedMatrix } = useSelector((state) => state.matrix);

    const [rows, setRows] = useState();
    const [cols, setCols] = useState();

    const handleGenerate = () => {
        if (rows > 0 && cols > 0) {
            dispatch(generateTables({ rows, cols }));
        }
    };

    const handleAddMatrix = () => {
        dispatch(addMatrix());
    };

    const renderTable = (matrix, title) => (
        <div className="mt-4">
            <h5 className="text-center">{title}</h5>
            <Table>
                <tbody>
                    {matrix.map((row, i) => (
                        <tr key={i}>
                            {row.map((val, j) => (
                                <td key={j} className="text-center">
                                    {val}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );

    return (
        <Container
            fluid
            className="d-flex flex-column justify-content-start align-items-center"
            style={{ backgroundColor: "#EE82EE", minHeight: "100vh", width: "100%" }}
        >
            <Row className="justify-content-center mt-3">
                <Col md={3}>
                    <Form.Control
                        type="number"
                        value={rows}
                        min="0"
                        onChange={(e) => setRows(Number(e.target.value))}
                        placeholder="Rows"
                    />
                </Col>
                <Col md={3}>
                    <Form.Control
                        type="number"
                        value={cols}
                        min="0"
                        onChange={(e) => setCols(Number(e.target.value))}
                        placeholder="Columns"
                    />
                </Col>
                <Col md="auto">
                    <Button variant="primary" onClick={handleGenerate}>
                        Generate
                    </Button>
                </Col>
                <Col md="auto">
                    <Button variant="success" onClick={handleAddMatrix}>
                        Add Matrix
                    </Button>
                </Col>
            </Row>

            <Row className="justify-content-center mt-4 w-100">
                <Col md={4}>{table1.length > 0 && renderTable(table1, "Sum of Indices")}</Col>
                <Col md={4}>{table2.length > 0 && renderTable(table2, "Multiplication of Indices")}</Col>
                <Col md={4}>{addedMatrix.length > 0 && renderTable(addedMatrix, "Added Matrix")}</Col>
            </Row>
        </Container>
    );
};

export default Matrix;
