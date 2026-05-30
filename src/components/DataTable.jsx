import { useState } from "react";

function DataTable() {
  const today = new Date().toISOString().split("T")[0];

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);

  const yesterday = yesterdayDate.toISOString().split("T")[0];

  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rajesh Export House",
      phone: "+91 98765 43210",
      email: "contact@rajeshexports.com",
      assignedBy: "Rahul Sharma",
      service: "Customs Clearance (Sea)",
      status: "New",
      notes: "",
      enquiryDate: today,
    },
    {
      id: 2,
      name: "Ananya Global Trading",
      phone: "+91 91234 56780",
      email: "info@ananyaglobal.in",
      assignedBy: "Amit Verma",
      service: "Air Freight Forwarding",
      status: "Interested",
      notes: "",
      enquiryDate: yesterday,
    },
    {
      id: 3,
      name: "Karan Enterprises Ltd",
      phone: "+91 99887 76655",
      email: "import@karanent.com",
      assignedBy: "Priya Singh",
      service: "IEC Registration",
      status: "Called",
      notes: "",
      enquiryDate: today,
    },
  ]);

  // Status Update
  const handleStatusChange = (id, value) => {
    const updatedUsers = users.map((user) =>
      user.id === id ? { ...user, status: value } : user
    );

    setUsers(updatedUsers);
  };

  // Notes Update
  const handleNotesChange = (e) => {
    setSelectedUser({
      ...selectedUser,
      notes: e.target.value,
    });
  };

  // Filters
  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ? true : user.status === statusFilter;

    const matchesDate =
      dateFilter === "All"
        ? true
        : dateFilter === "Today"
        ? user.enquiryDate === today
        : user.enquiryDate === yesterday;

    return matchesSearch && matchesStatus && matchesDate;
  });

  return (
    <>
      <div className="table-container">
        <div className="table-header">
          <h2>Leads Management</h2>

          <div className="filters">
            {/* Search */}
            <input
              type="text"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />

            {/* Date Filter */}
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="filter-dropdown"
            >
              <option value="All">All Dates</option>
              <option value="Today">Today's Enquiries</option>
              <option value="Yesterday">Yesterday's Enquiries</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-dropdown"
            >
              <option value="All">All Status</option>
              <option value="New">New</option>
              <option value="Called">Called</option>
              <option value="Interested">Interested</option>
              <option value="Not Interested">Not Interested</option>
              <option value="Follow Up">Follow Up</option>
              <option value="Closed Won">Closed Won</option>
              <option value="Closed Lost">Closed Lost</option>
            </select>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Phone No</th>
              <th>Email ID</th>
              <th>Assigned By</th>
              <th>Status</th>
              <th>Details</th>
              <th>Transfer</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.phone}</td>
                <td>{user.email}</td>
                <td>{user.assignedBy}</td>
                <td>
                  <select
                    value={user.status}
                    onChange={(e) =>
                      handleStatusChange(user.id, e.target.value)
                    }
                    className="status-dropdown"
                  >
                    <option>New</option>
                    <option>Called</option>
                    <option>Interested</option>
                    <option>Not Interested</option>
                    <option>Follow Up</option>
                    <option>Closed Won</option>
                    <option>Closed Lost</option>
                  </select>
                </td>

                <td>
                  <button
                    className="details-btn"
                    onClick={() => setSelectedUser(user)}
                  >
                    View
                  </button>
                </td>

                <td>
                  <button className="transfer-btn">Transfer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {selectedUser && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Lead Details</h2>

            <div className="details-content">
              <p>
                <strong>Name:</strong> {selectedUser.name}
              </p>

              <p>
                <strong>Email:</strong> {selectedUser.email}
              </p>

              <p>
                <strong>Phone:</strong> {selectedUser.phone}
              </p>

              <p>
                <strong>Assigned By:</strong> {selectedUser.assignedBy}
              </p>

              <p>
                <strong>Service:</strong> {selectedUser.service}
              </p>

              <div className="notes-section">
                <label>Notes</label>
                <textarea
                  placeholder="Write notes here..."
                  value={selectedUser.notes}
                  onChange={handleNotesChange}
                ></textarea>
              </div>
            </div>

            <div className="modal-buttons">
              <button
                className="save-btn"
                onClick={() => {
                  const updatedUsers = users.map((user) =>
                    user.id === selectedUser.id ? selectedUser : user
                  );

                  setUsers(updatedUsers);
                  alert("Notes Saved");
                }}
              >
                Save Notes
              </button>

              <button
                className="close-btn"
                onClick={() => setSelectedUser(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DataTable;