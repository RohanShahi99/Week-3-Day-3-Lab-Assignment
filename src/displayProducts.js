import React, { useState } from "react";
import { Modal } from "react-bootstrap";

function DisplayProducts({ products, handleAdd, handleSubtract }) {
  const [show, setShow] = useState(false);
  const [showImge, setShowImge] = useState({});

  const handleClose = () => setShow(false);
  const handleShow = (product) => {
    setShow(true);
    setShowImge(product);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px" }}>
      <table className="table table-bordered">
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              {/* Product name + image */}
              <td style={{ width: "220px", verticalAlign: "middle", padding: "15px" }}>
                <div style={{ fontWeight: "500", marginBottom: "8px" }}>{product.desc}</div>
                <img
                  src={product.image}
                  alt={product.desc}
                  width="80"
                  height="80"
                  style={{ cursor: "pointer", objectFit: "cover" }}
                  onClick={() => handleShow(product)}
                />
              </td>

              {/* Add / Subtract buttons */}
              <td style={{ verticalAlign: "middle", padding: "15px" }}>
                <button
                  className="btn btn-secondary btn-sm me-1"
                  onClick={() => handleAdd(product.id)}
                  style={{ fontSize: "16px", lineHeight: 1 }}
                >
                  ⊕
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleSubtract(product.id)}
                  style={{ fontSize: "16px", lineHeight: 1 }}
                >
                  ⊖
                </button>
              </td>

              {/* Quantity */}
              <td style={{ verticalAlign: "middle", width: "110px", padding: "15px" }}>
                <div style={{ fontSize: "12px", marginBottom: "4px" }}>Quantity</div>
                <input
                  type="text"
                  readOnly
                  value={product.quantity}
                  style={{ width: "50px", textAlign: "center" }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal / Lightbox */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{showImge.desc}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            src={showImge.image}
            width="350"
            alt={showImge.desc}
            className="mx-5"
            style={{ objectFit: "cover" }}
          />
          <p style={{ marginTop: "10px" }}>
            <span className="text-dark fw-bold">Ratings:</span> {showImge.ratings}/5
          </p>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default DisplayProducts;