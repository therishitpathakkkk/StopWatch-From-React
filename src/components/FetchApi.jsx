import React, { useEffect, useState } from 'react';
import './FetchApi.css';

const FetchApi = () => {

  const [Users, setUsers] = useState([]);
  const [Loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <h1 className="title">User List</h1>

      {Loading ? (
        <h3 className="loading">Loading...</h3>
      ) : (
        <div className="card-container">
          {Users.map((val) => (
            <div className="card" key={val.id}>
              <h2>{val.name}</h2>
              <p><strong>Email:</strong> {val.email}</p>
              <p><strong>City:</strong> {val.address.city}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FetchApi;