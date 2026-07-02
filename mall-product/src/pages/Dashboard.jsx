import React from "react";

const summaryCards = [
  {
    label: "Total Sales",
    value: "$42.8k",
    note: "12% increase from last week",
  },
  {
    label: "Orders",
    value: "1,248",
    note: "8% more completed orders",
  },
  {
    label: "Active Customers",
    value: "3,204",
    note: "Customers this month",
  },
  {
    label: "Products",
    value: "184",
    note: "Available in catalog",
  },
];

const recentOrders = [
  { id: "#0012", customer: "Sanidhya Dwivedi",total: "$420",status: "Shipped", date: "Jun 21" },
  { id: "#0013", customer: "Shuchi Dwivedi", total: "$125", status: "Processing", date: "Jun 22" },
  { id: "#0014", customer: "Ravi Dwivedi",   total: "$92",    status: "Delivered", date: "Jun 22" },
  { id: "#0015", customer: "Sagar Yadav",    total: "$210",    status: "Pending", date: "Jun 23" },
];

const topProducts = [
  { name: "Wireless Headphones", sold: 128, revenue: "$5.4k" },
  { name: "Smart Watch", sold: 92, revenue: "$4.1k" },
  { name: "Running Shoes", sold: 78, revenue: "$3.3k" },
];

function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="page-header 
      d-flex flex-column 
      flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h2 className="mb-1">Dashboard</h2>
          <p className="text-muted mb-0">
            A responsive overview of your store performance, orders, and top products.
          </p>
        </div>
      </div>

      <div className="row g-3 mb-4">
        {summaryCards.map((card) => (
          <div key={card.label} className="col-12 col-sm-6 col-xl-3">
            <div className="dashboard-card h-100">
              <div>
                <div className="dashboard-card-title">{card.label}</div>
                <div className="dashboard-card-value">{card.value}</div>
              </div>
              <div className="dashboard-card-note">{card.note}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-12 col-xl-8">
          <div className="dashboard-panel h-100">
            <div className="dashboard-panel-header">
              <div>
                <h3 className="dashboard-panel-title mb-1">Recent Orders</h3>
                <p className="dashboard-panel-subtitle mb-0">
                  Track the latest order activity and fulfillment status.
                </p>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table mb-0 dashboard-table">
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
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.status}</td>
                      <td className="d-none d-md-table-cell">{order.total}</td>
                      <td className="d-none d-lg-table-cell">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-4">
          <div className="dashboard-panel h-100">
            <div className="dashboard-panel-header">
              <div>
                <h3 className="dashboard-panel-title mb-1">Top Products</h3>
                <p className="dashboard-panel-subtitle mb-0">
                  Products with the highest revenue and demand.
                </p>
              </div>
            </div>

            <ul className="dashboard-summary-list">
              {topProducts.map((product) => (
                <li key={product.name}>
                  <span>{product.name}</span>
                  <span>{product.sold} sold</span>
                  <span>{product.revenue}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
