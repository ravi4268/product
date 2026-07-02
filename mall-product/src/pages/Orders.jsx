import React, { useState } from "react";

const initialOrders = [
  { id: "#1001", customer: "Sanidhya Dwivedi", status: "Processing", total: "$124.00", date: "Jun 20" },
  { id: "#1002", customer: "Shuchi Dwivedi", status: "Shipped", total: "$229.00", date: "Jun 21" },
  { id: "#1003", customer: "Ravi Dwivedi", status: "Delivered", total: "$89.00", date: "Jun 21" },
  { id: "#1004", customer: "Sagar Yadav", status: "Pending", total: "$310.00", date: "Jun 22" },
];

const statusOptions = ["All", "Pending", "Processing", "Shipped", "Delivered", "Canceled"];
const statusClasses = {
  Pending: "warning",
  Processing: "info",
  Shipped: "primary",
  Delivered: "success",
  Canceled: "danger",
};

function Orders() {
  const [orders] = useState(initialOrders);
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredOrders = orders.filter((order) =>
    statusFilter === "All" ? true : order.status === statusFilter
  );

  return (
    <div className="orders-page">
      <div className="page-header d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h2 className="mb-1">Orders</h2>
          <p className="text-muted mb-0">
            Manage orders with responsive filtering and quick status overview.
          </p>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-md-6 col-xl-3">
          <div className="dashboard-card h-100">
            <div className="dashboard-card-title">Total Orders</div>
            <div className="dashboard-card-value">{orders.length}</div>
            <div className="dashboard-card-note">All orders in the system</div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <div className="dashboard-card h-100">
            <div className="dashboard-card-title">Pending</div>
            <div className="dashboard-card-value">
              {orders.filter((order) => order.status === "Pending").length}
            </div>
            <div className="dashboard-card-note">Waiting fulfillment</div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <div className="dashboard-card h-100">
            <div className="dashboard-card-title">Shipped</div>
            <div className="dashboard-card-value">
              {orders.filter((order) => order.status === "Shipped").length}
            </div>
            <div className="dashboard-card-note">On the way</div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <div className="dashboard-card h-100">
            <div className="dashboard-card-title">Delivered</div>
            <div className="dashboard-card-value">
              {orders.filter((order) => order.status === "Delivered").length}
            </div>
            <div className="dashboard-card-note">Completed orders</div>
          </div>
        </div>
      </div>

      <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 mb-3">
        <div className="status-filter-group">
          {statusOptions.map((status) => (
            <button
              key={status}
              type="button"
              className={`btn btn-sm ${statusFilter === status ? "btn-primary" : "btn-outline-secondary"}`}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="text-muted">
          Showing {filteredOrders.length} of {orders.length} orders
        </div>
      </div>

      <div className="table-responsive shadow-sm rounded">
        <table className="table orders-table mb-0">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Status</th>
              <th className="d-none d-md-table-cell">Total</th>
              <th className="d-none d-lg-table-cell">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td data-label="Order">{order.id}</td>
                <td data-label="Customer">{order.customer}</td>
                <td data-label="Status">
                  <span className={`badge bg-${statusClasses[order.status] || "secondary"}`}>
                    {order.status}
                  </span>
                </td>
                <td className="d-none d-md-table-cell" data-label="Total">{order.total}</td>
                <td className="d-none d-lg-table-cell" data-label="Date">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
