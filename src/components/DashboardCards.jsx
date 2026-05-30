function DashboardCards() {
  const cards = [
    {
      title: "Total Customers",
      value: "3,842",
    },
    {
      title: "Monthly Revenue",
      value: "₹12,75,000",
    },
    {
      title: "Pending Leads",
      value: "146",
    },
    {
      title: "Closed Deals",
      value: "528",
    },
  ];

  return (
    <div className="cards-container">
      {cards.map((card, index) => (
        <div className="card" key={index}>
          <h3>{card.title}</h3>
          <p>{card.value}</p>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;