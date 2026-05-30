import Sidebar from "../components/Sidebar";
import DashboardCards from "../components/DashboardCards";
import DataTable from "../components/DataTable";

import "../styles/dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="main-content">
        <h1>Dashboard</h1>

        <DashboardCards />

        <DataTable />
      </div>
    </div>
  );
}

export default Dashboard;