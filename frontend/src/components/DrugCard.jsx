const DrugCard = ({ drug }) => {
  return (
    <div className="drug-card">
      <h3>{drug.name} ({drug.id})</h3>
      <p><strong>Category:</strong> {drug.category}</p>
      <p><strong>Phase:</strong> {drug.phase}</p>
      <p><strong>Price Range:</strong> {drug.price_range}</p>
      <h4>Approvals:</h4>
      <ul>
        {drug.approvals.map((approval, index) => (
          <li key={index}>
            {approval.agency}: {approval.indication} ({approval.date})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DrugCard;
