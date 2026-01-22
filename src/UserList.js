import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Erreur lors du chargement des utilisateurs");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h3>Chargement...</h3>;
  }

  if (error) {
    return <h3>{error}</h3>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Liste des utilisateurs</h1>

      {listOfUser.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid gray",
            margin: "10px 0",
            padding: "10px",
            borderRadius: "5px"
          }}
        >
          <p><strong>Nom :</strong> {user.name}</p>
          <p><strong>Nom d'utilisateur :</strong> {user.username}</p>
          <p><strong>Email :</strong> {user.email}</p>
          <p><strong>Ville :</strong> {user.address.city}</p>
          <p><strong>Téléphone :</strong> {user.phone}</p>
        </div>
      ))}
    </div>
  );
};

export default UserList;