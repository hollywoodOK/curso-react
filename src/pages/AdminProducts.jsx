import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { Alert, Button, Card, Col, Form, Row, Spinner } from "react-bootstrap";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { Helmet } from "react-helmet-async";
import { db } from "../firebase";
import ProductVisual from "../components/ProductVisual";

const emptyForm = { name: "", description: "", price: "", icon: "📦", imageUrl: "" };

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      if (!db) {
        setError("Configura Firebase en el archivo .env para administrar productos.");
        setLoading(false);
        return;
      }

      try {
        const snapshot = await getDocs(collection(db, "products"));
        setProducts(snapshot.docs.map((product) => {
          const data = product.data();
          return { id: product.id, ...data, price: Number(data.price) };
        }));
      } catch (loadError) {
        setError(loadError.message || "No se pudieron cargar los productos.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const name = form.name.trim();
    const price = Number(form.price);

    if (!name) {
      setError("El nombre del producto es obligatorio.");
      return;
    }
    if (!Number.isFinite(price) || price <= 0) {
      setError("El precio debe ser mayor a 0.");
      return;
    }

    const imageUrl = form.imageUrl.trim();
    if (imageUrl) {
      let parsedImageUrl;
      try {
        parsedImageUrl = new URL(imageUrl);
      } catch {
        setError("Ingresa un enlace de imagen válido que comience con http:// o https://.");
        return;
      }
      if (!["http:", "https:"].includes(parsedImageUrl.protocol)) {
        setError("El enlace de imagen debe comenzar con http:// o https://.");
        return;
      }
    }

    const productData = {
      name,
      description: form.description.trim(),
      price,
      icon: form.icon.trim() || "📦",
      imageUrl,
    };

    setSaving(true);
    try {
      if (editingId) {
        await updateDoc(doc(db, "products", editingId), productData);
        setProducts((currentProducts) =>
          currentProducts.map((product) => product.id === editingId ? { ...product, ...productData } : product)
        );
      } else {
        const newProduct = await addDoc(collection(db, "products"), productData);
        setProducts((currentProducts) => [...currentProducts, { id: newProduct.id, ...productData }]);
      }
      setForm(emptyForm);
      setEditingId(null);
    } catch (saveError) {
      setError(saveError.message || "No se pudo guardar el producto.");
    } finally {
      setSaving(false);
    }
  }

  function startEditing(product) {
    setEditingId(product.id);
    setForm({
      name: product.name || "",
      description: product.description || "",
      price: String(product.price ?? ""),
      icon: product.icon || "📦",
      imageUrl: product.imageUrl || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(product) {
    if (!window.confirm(`¿Eliminar "${product.name}"?`)) return;
    setError("");
    try {
      await deleteDoc(doc(db, "products", product.id));
      setProducts((currentProducts) => currentProducts.filter((item) => item.id !== product.id));
      if (editingId === product.id) {
        setEditingId(null);
        setForm(emptyForm);
      }
    } catch (deleteError) {
      setError(deleteError.message || "No se pudo eliminar el producto.");
    }
  }

  function cancelEditing() {
    setEditingId(null);
    setForm(emptyForm);
  }

  return (
    <main className="container page-content">
      <Helmet><title>Gestión de productos | T de Tienda</title></Helmet>
      <div className="section-heading">
        <p className="eyebrow">PANEL DE GESTIÓN</p>
        <h1>Productos</h1>
        <p>Agrega, edita o elimina productos del catálogo.</p>
      </div>

      {error && <Alert variant="danger" role="alert">{error}</Alert>}
      <Card className="admin-form-card mb-4">
        <Card.Body>
          <Card.Title>{editingId ? "Editar producto" : "Nuevo producto"}</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group controlId="product-name">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control name="name" value={form.name} onChange={updateField} required />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group controlId="product-price">
                  <Form.Label>Precio</Form.Label>
                  <Form.Control
                    name="price"
                    type="number"
                    min="0.01"
                    step="any"
                    value={form.price}
                    onChange={updateField}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group controlId="product-icon">
                  <Form.Label>Ícono</Form.Label>
                  <Form.Control name="icon" value={form.icon} onChange={updateField} maxLength={8} />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="product-description">
                  <Form.Label>Descripción</Form.Label>
                  <Form.Control name="description" value={form.description} onChange={updateField} />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="product-image-url">
                  <Form.Label>Enlace de imagen (opcional)</Form.Label>
                  <Form.Control
                    name="imageUrl"
                    type="url"
                    value={form.imageUrl}
                    onChange={updateField}
                    placeholder="https://ejemplo.com/monitor.jpg"
                  />
                  <Form.Text muted>
                    Usa el enlace directo al archivo de imagen con un formato válido.
                  </Form.Text>
                </Form.Group>
                {form.imageUrl.trim() && (
                  <ProductVisual
                    product={{ name: form.name, icon: form.icon, imageUrl: form.imageUrl }}
                    className="admin-image-preview"
                  />
                )}
              </Col>
            </Row>
            <div className="admin-form-actions">
              <Button type="submit" disabled={saving || loading || !db}>
                {saving ? "Guardando..." : editingId ? "Guardar cambios" : "Agregar producto"}
              </Button>
              {editingId && <Button type="button" variant="outline-secondary" onClick={cancelEditing}>Cancelar</Button>}
            </div>
          </Form>
        </Card.Body>
      </Card>

      <h2 className="admin-list-title">Catálogo ({products.length})</h2>
      {loading ? (
        <div className="status-message"><Spinner animation="border" size="sm" role="status" /> Cargando productos...</div>
      ) : products.length === 0 ? (
        <p className="status-message">Aún no hay productos guardados en Firestore.</p>
      ) : (
        <div className="admin-product-list">
          {products.map((product) => (
            <Card key={product.id}>
              <Card.Body className="admin-product-row">
                <ProductVisual product={product} className="admin-product-icon" />
                <div className="admin-product-details">
                  <strong>{product.name}</strong>
                  <span>{product.description || "Sin descripción"} · ${Number(product.price).toLocaleString("es-CL")}</span>
                </div>
                <div className="admin-product-actions">
                  <Button variant="outline-secondary" size="sm" onClick={() => startEditing(product)} aria-label={`Editar ${product.name}`}>
                    <FiEdit2 aria-hidden="true" /> Editar
                  </Button>
                  <Button variant="outline-danger" size="sm" onClick={() => handleDelete(product)} aria-label={`Eliminar ${product.name}`}>
                    <FiTrash2 aria-hidden="true" /> Eliminar
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}

export default AdminProducts;
