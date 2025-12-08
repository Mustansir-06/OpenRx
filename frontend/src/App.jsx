import React, { useState, useEffect } from 'react';
import DrugCard from './components/DrugCard.jsx';

const API_URL = '/api/drugs'; // Assumes the frontend is served from the same host as the backend

const App = () => {
  const [drugs, setDrugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setDrugs(data);
        setLoading(false);
      })
      .catch(e => {
        console.error("Fetching error: ", e);
        setError(e.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading medicine data...</div>;
  if (error) return <div>Error fetching data: {error}. Is the backend running?</div>;

  return (
    <div className="App">
      <h1>OpenRx Medicine Index</h1>
      <div className="drug-list">
        {drugs.map(drug => (
          <DrugCard key={drug.id} drug={drug} />
        ))}
      </div>
    </div>
  );
};

export default App;
