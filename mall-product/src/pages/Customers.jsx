import React, { useEffect, useState } from "react";

const STORAGE_KEY = "mall-product-customers";

const initialCustomers = [
  { id: 1, name: "Sanidhya Dwivedi", email: "dwivedisanidhya19@gmail.com", phone: "921639256", country: "India", status: "Active" },
  { id: 2, name: "Shuchi Dwivedi", email: "shuchidwivedi15@gmail.com", phone: "9462621780", country: "India", status: "Pending" },
  { id: 3, name: "Ravi Dwivedi", email: "ravidwivedi17@gmail.com", phone: "9414224225", country: "India", status: "Active" },
  { id: 4, name: "Udit Parrek", email: "udit12@gmail.com", phone: "9826394656", country: "India", status: "Canceled" },
];

const statusOptions = ["Active", "Pending", "Canceled"];

function Customers() {
  const [customers, setCustomers] = useState(() => {
    if (typeof window === "undefined") return initialCustomers;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialCustomers;
    } catch {
      return initialCustomers;
    }
  });

  const [nextId, setNextId] = useState(() => {
    if (typeof window === "undefined") return initialCustomers.length + 1;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.reduce((max, customer) => Math.max(max, customer.id), 0) + 1;
      }
    } catch {
      // ignore parse errors and fall back to default
    }
    return initialCustomers.length + 1;
  });

  const [statusFilter, setStatusFilter] = useState("All");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "India",
    status: "Pending",
  });

  const counts = {
    total: customers.length,
    active: customers.filter((customer) => customer.status === "Active").length,
    pending: customers.filter((customer) => customer.status === "Pending").length,
    canceled: customers.filter((customer) => customer.status === "Canceled").length,
  };

  const filteredCustomers = customers.filter((customer) =>
    statusFilter === "All" ? true : customer.status === statusFilter
  );

  const handleDelete = (id) => {
    setCustomers((prev) => prev.filter((customer) => customer.id !== id));
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddCustomer = (event) => {
    event.preventDefault();
    if (!formData.name) {
      return;
    }

    const newCustomer = {
      id: nextId,
      name: formData.name,
      email: formData.email || `guest-${nextId}@example.com`,
      phone: formData.phone,
      country: formData.country,
      status: formData.status,
    };

    setCustomers((prev) => [newCustomer, ...prev]);
    setNextId((prev) => prev + 1);

    setFormData({
      name: "",
      email: "",
      phone: "",
      country: "India",
      status: "Pending",
    });
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
    }
  }, [customers]);

  return (
    <div className="customers-page">
      <div className="page-header d-flex flex-column 
      flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h2 className="mb-1">Customers</h2>
          <p className="text-muted mb-0">
            Add, filter, and manage customers with responsive status preview.
          </p>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-lg-8">
          <div className="customer-summary-grid">
            <div className="customer-summary-card">
              <h3>All Customers</h3>
              <p className="mb-1 display-6">{counts.total}</p>
              <small>Registered customers</small>
            </div>
            <div className="customer-summary-card">
              <h3>Active</h3>
              <p className="mb-1 display-6">{counts.active}</p>
              <small>Currently active</small>
            </div>
            <div className="customer-summary-card">
              <h3>Pending</h3>
              <p className="mb-1 display-6">{counts.pending}</p>
              <small>Awaiting approval</small>
            </div>
            <div className="customer-summary-card">
              <h3>Canceled</h3>
              <p className="mb-1 display-6">{counts.canceled}</p>
              <small>Cancelled accounts</small>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-4">
          <div className="customer-add-card h-100">
            <h3 className="mb-3">Add Customer</h3>
            <form onSubmit={handleAddCustomer} className="customer-add-form">
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="text"
                  className="form-control"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter phone"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Country</label>
                <input
                  type="text"
                  className="form-control"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  {statusOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Add Customer
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="d-flex flex-column flex-md-row 
      align-items-start align-items-md-center justify-content-between gap-3 mb-3">
        <div className="status-filter-group">
          {['All', 'Active', 'Pending', 'Canceled'].map((status) => (
            <button
              key={status}
              type="button"
              className={`btn btn-sm ${statusFilter === status ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="text-muted">
          Showing {filteredCustomers.length} of {counts.total} customers
        </div>
      </div>

      <div className="table-responsive shadow-sm rounded">
        <table className="table customers-table mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th className="d-none d-md-table-cell">Phone</th>
              <th className="d-none d-lg-table-cell">Country</th>
              <th>Status</th>
              <th className="text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer.id}>
                <td data-label="Name">{customer.name}</td>
                <td data-label="Email">{customer.email}</td>
                <td className="d-none d-md-table-cell" data-label="Phone">{customer.phone}</td>
                <td className="d-none d-lg-table-cell" data-label="Country">{customer.country}</td>
                <td data-label="Status">
                  <span className={`customer-status ${customer.status.toLowerCase()}`}>
                    {customer.status}
                  </span>
                </td>
                <td className="text-end" data-label="Action">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger delete-btn"
                    onClick={() => handleDelete(customer.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;
