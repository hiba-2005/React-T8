import { useEffect, useState } from "react";
import axios from "axios";

function AxiosData() {
  // tableau des utilisateurs
  const [people, setPeople] = useState([]);

  // état de chargement
  const [isLoading, setIsLoading] = useState(false);

  // message d'erreur
  const [errorMessage, setErrorMessage] = useState("");

  // fonction pour récupérer les utilisateurs avec axios
  const loadUsers = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await axios.get("https://randomuser.me/api/?results=8");

      // response.data.results contient la liste des profils
      setPeople(response.data.results);
    } catch (error) {
      setErrorMessage("Impossible de charger les utilisateurs.");
    } finally {
      setIsLoading(false);
    }
  };

  // chargement automatique au montage du composant
  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <section className="card-block">
      <div className="block-header">
        <div>
          <span className="tag axios-tag">Axios</span>
          <h2>Profils récupérés avec axios</h2>
        </div>

        <button className="reload-button" onClick={loadUsers}>
          Recharger
        </button>
      </div>

      <p className="intro-text">
        Ce composant utilise <strong>axios</strong> pour récupérer de vrais
        profils utilisateurs avec photo, email, téléphone et pays.
      </p>

      {isLoading && (
        <p className="loading-message">Chargement des profils...</p>
      )}

      {errorMessage && (
        <p className="error-message">Erreur : {errorMessage}</p>
      )}

      {!isLoading && !errorMessage && (
        <div className="user-grid">
          {people.map((user, index) => (
            <div key={index} className="user-profile-card">
              <img
                src={user.picture.large}
                alt={`${user.name.first} ${user.name.last}`}
                className="profile-image"
              />

              <h3>
                {user.name.first} {user.name.last}
              </h3>

              <p>
                <strong>Email :</strong> {user.email}
              </p>

              <p>
                <strong>Téléphone :</strong> {user.phone}
              </p>

              <p>
                <strong>Ville :</strong> {user.location.city}
              </p>

              <p>
                <strong>Pays :</strong> {user.location.country}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AxiosData;