import {
  FaHome,
  FaUsers,
  FaChartBar,
  FaCog,
  FaUserCircle,
} from "react-icons/fa";

function Sidebar() {
  // Dummy Logged In Employee

  const employee = {
    name: "Rahul Sharma",
    email: "rahulsharma@company.com",
  };

  return (
    <div className="sidebar">
      {/* Logo */}

      <div>
        <h2 className="logo">
          Drasken CRM
        </h2>

        {/* Navigation */}

        <ul className="nav-links">
          <li>
            <FaHome /> My Leads
          </li>

          <li>
            <FaUsers /> Customers
          </li>

          <li>
            <FaChartBar /> Analysis
          </li>

          <li>
            <FaCog /> Settings
          </li>
        </ul>
      </div>

      {/* Account Section */}

      <div className="account-section">
        <div className="account-header">
          <FaUserCircle className="account-icon" />

          <div>
            <h4>Account</h4>

            <p>{employee.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;