import React, { useState, useEffect } from "react";

const inventoryStats = [
  { label: "Total Items", value: "1,842", note: "All tracked inventory" },
  { label: "Low Stock", value: "29", note: "Needs reorder soon" },
  { label: "In Transit", value: "112", note: "Incoming shipments" },
  { label: "Available", value: "1,701", note: "Ready for sale" },
];

const initialItems = [
  { sku: "SKU-1001", name: "Classic Sneakers", category: "Footwear", stock: 12, status: "In stock" },
  { sku: "SKU-1002", name: "Wireless Headphones", category: "Electronics", stock: 7, status: "Low stock" },
  { sku: "SKU-1003", name: "Portable Charger", category: "Accessories", stock: 20, status: "In stock" },
  { sku: "SKU-1004", name: "Travel Backpack", category: "Bags", stock: 4, status: "Low stock" },
  { sku: "SKU-1005", name: "Smart Watch", category: "Wearables", stock: 15, status: "In stock" },
];

function Inventory() {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem("inventory-items");
      return raw ? JSON.parse(raw) : initialItems;
    } catch (e) {
      return initialItems;
    }
  });
  const [formData, setFormData] = useState({
    sku: "",
    name: "",
    category: "",
    stock: "",
    status: "In stock",
  });

  const statusSummary = [
    {
      label: "In stock",
      value: items.filter((item) => item.status === "In stock").length,
      description: "Items ready for sale.",
      variant: "bg-success text-white",
    },
    {
      label: "Low stock",
      value: items.filter((item) => item.status === "Low stock").length,
      description: "Needs monitoring.",
      variant: "bg-warning text-dark",
    },
    {
      label: "Reorder urgent",
      value: items.filter((item) => item.stock <= 5).length,
      description: "Order these first.",
      variant: "bg-danger text-white",
    },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.sku.trim() || !formData.name.trim()) {
      return;
    }

    const nextItem = {
      sku: formData.sku.trim(),
      name: formData.name.trim(),
      category: formData.category.trim() || "Misc",
      stock: Number(formData.stock) || 0,
      status: formData.status,
    };
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.sku === nextItem.sku);
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = nextItem;
        return copy;
      }
      return [nextItem, ...prev];
    });
    setFormData({ sku: "", name: "", category: "", stock: "", status: "In stock" });
  };

  useEffect(() => {
    try {
      localStorage.setItem("inventory-items", JSON.stringify(items));
    } catch (e) {
      // ignore
    }
  }, [items]);

  return (
    <div className="inventory-page">
      <div className="page-header d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h2 className="mb-1">Inventory</h2>
          <p className="text-muted mb-0">
            Monitor stock levels, reorder needs, and inventory status in a responsive view.
          </p>
        </div>
      </div>

      <div className="row g-3 mb-4 inventory-status-summary">
        {statusSummary.map((status) => (
          <div key={status.label} className="col-12 col-md-4">
            <div className="inventory-status-card h-100 d-flex flex-column justify-content-between">
              <div>
                <div className={`inventory-status-badge ${status.variant}`}>{status.label}</div>
                <div className="inventory-status-value">{status.value}</div>
              </div>
              <p className="inventory-status-note mb-0">{status.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3 mb-4">
        {inventoryStats.map((stat) => (
          <div key={stat.label} className="col-12 col-sm-6 col-xl-3">
            <div className="inventory-card h-100">
              <div className="inventory-card-title">{stat.label}</div>
              <div className="inventory-card-value">{stat.value}</div>
              <div className="inventory-card-note">{stat.note}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-12 col-xl-7">
          <div className="inventory-panel h-100">
            <div className="inventory-panel-header mb-3">
              <h3 className="inventory-panel-title mb-1">Inventory Items</h3>
              <p className="inventory-panel-subtitle mb-0">
                A responsive product inventory list that adapts to mobile and desktop.
              </p>
            </div>

            <div className="table-responsive shadow-sm rounded">
              <table className="table inventory-table mb-0">
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Name</th>
                    <th className="d-none d-md-table-cell">Category</th>
                    <th className="d-none d-lg-table-cell">Stock</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.sku}>
                      <td data-label="SKU">{item.sku}</td>
                      <td data-label="Name">{item.name}</td>
                      <td className="d-none d-md-table-cell" data-label="Category">{item.category}</td>
                      <td className="d-none d-lg-table-cell" data-label="Stock">{item.stock}</td>
                      <td data-label="Status">
                        <span className={`badge ${item.status === "Low stock" ? "bg-warning text-dark" : item.status === "In stock" ? "bg-success" : "bg-secondary text-white"}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-5">
          <div className="inventory-panel h-100 mb-3">
            <div className="inventory-panel-header mb-3">
              <h3 className="inventory-panel-title mb-1">Add Inventory Item</h3>
              <p className="inventory-panel-subtitle mb-0">
                Add new products quickly and keep the list responsive for mobile.
              </p>
            </div>
            <form className="inventory-add-form" onSubmit={handleSubmit}>
              <div className="inventory-form-grid">
                <div className="inventory-form-group">
                  <label htmlFor="sku">SKU</label>
                  <input
                    id="sku"
                    name="sku"
                    type="text"
                    value={formData.sku}
                    onChange={handleChange}
                    className="inventory-form-input"
                    placeholder="SKU-1006"
                  />
                </div>
                <div className="inventory-form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="inventory-form-input"
                    placeholder="New product name"
                  />
                </div>
                <div className="inventory-form-group">
                  <label htmlFor="category">Category</label>
                  <input
                    id="category"
                    name="category"
                    type="text"
                    value={formData.category}
                    onChange={handleChange}
                    className="inventory-form-input"
                    placeholder="Category"
                  />
                </div>
                <div className="inventory-form-group">
                  <label htmlFor="stock">Stock</label>
                  <input
                    id="stock"
                    name="stock"
                    type="number"
                    min="0"
                    value={formData.stock}
                    onChange={handleChange}
                    className="inventory-form-input"
                    placeholder="0"
                  />
                </div>
                <div className="inventory-form-group inventory-status-select">
                  <label htmlFor="status">Status</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="inventory-form-input"
                  >
                    <option>In stock</option>
                    <option>Low stock</option>
                    <option>Out of stock</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="inventory-form-submit">
                Save Item
              </button>
            </form>
          </div>         
        </div>
      </div>
    </div>
  );
}

export default Inventory;
