import React from "react";

const reportSummary = [
  { label: "Total Revenue", value: "$84.2k", note: "Up 18% from last month" },
  { label: "Orders", value: "1,522", note: "12% higher conversion" },
  { label: "New Customers", value: "324", note: "Strong acquisition" },
  { label: "Average Order", value: "$55.40", note: "Improved basket value" },
];

const regionSales = [
  { region: "North America", revenue: "$28.4k", growth: "+21%" },
  { region: "Europe", revenue: "$19.7k", growth: "+14%" },
  { region: "Asia", revenue: "$15.3k", growth: "+9%" },
  { region: "Other", revenue: "$8.8k", growth: "+6%" },
];

const topChannels = [
  { channel: "Online Store", percent: "42%" },
  { channel: "Mobile App", percent: "28%" },
  { channel: "Marketplaces", percent: "18%" },
  { channel: "In-Store", percent: "12%" },
];

const insights = [
  "Weekend promotions drove a 30% uplift in conversions.",
  "Email campaigns showed highest repeat purchase rate.",
  "Premium category revenue grew faster than average.",
];

function Reports() {
  return (
    <div className="reports-page">
      <div className="page-header d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h2 className="mb-1">Reports</h2>
          <p className="text-muted mb-0">
            View responsive sales analytics, revenue breakdowns, and customer performance.
          </p>
        </div>
      </div>

      <div className="row g-3 mb-4">
        {reportSummary.map((item) => (
          <div key={item.label} className="col-12 col-sm-6 col-xl-3">
            <div className="reports-card h-100">
              <div className="reports-card-title">{item.label}</div>
              <div className="reports-card-value">{item.value}</div>
              <div className="reports-card-note">{item.note}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-12 col-xl-7">
          <div className="reports-panel h-100">
            <div className="reports-panel-header">
              <div>
                <h3 className="reports-panel-title mb-1">Revenue by Region</h3>
                <p className="reports-panel-subtitle mb-0">
                  Sales performance across your key markets.
                </p>
              </div>
            </div>

            <div className="table-responsive shadow-sm rounded">
              <table className="table report-table mb-0">
                <thead>
                  <tr>
                    <th>Region</th>
                    <th className="d-none d-md-table-cell">Revenue</th>
                    <th className="d-none d-lg-table-cell">Growth</th>
                  </tr>
                </thead>
                <tbody>
                  {regionSales.map((row) => (
                    <tr key={row.region}>
                      <td data-label="Region">{row.region}</td>
                      <td className="d-none d-md-table-cell" data-label="Revenue">{row.revenue}</td>
                      <td className="d-none d-lg-table-cell" data-label="Growth">{row.growth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-5">
          <div className="reports-panel h-100">
            <div className="reports-panel-header">
              <div>
                <h3 className="reports-panel-title mb-1">Top Channels</h3>
                <p className="reports-panel-subtitle mb-0">
                  Where customers are converting most often.
                </p>
              </div>
            </div>

            <ul className="reports-metric-list">
              {topChannels.map((item) => (
                <li key={item.channel}>
                  <span>{item.channel}</span>
                  <span>{item.percent}</span>
                </li>
              ))}
            </ul>

            <div className="reports-insights mt-4">
              <h4>Insights</h4>
              <ul>
                {insights.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
