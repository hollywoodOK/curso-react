import Item from "./Item";
import { Col, Row } from "react-bootstrap";

function ProductList({ products }) {
  return (
    <Row className="g-4">
      {products.map((product) => (
        <Col key={product.id} xs={12} sm={6} lg={4}>
          <Item product={product} />
        </Col>
      ))}
    </Row>
  );
}

export default ProductList;
