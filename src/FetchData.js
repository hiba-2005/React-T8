import { useEffect, useState } from "react";

function FetchData() {
  // tableau qui va contenir les albums récupérés
  const [albums, setAlbums] = useState([]);

  // état pour savoir si les données sont en cours de chargement
  const [isLoading, setIsLoading] = useState(false);

  // message d'erreur si la requête échoue
  const [errorMessage, setErrorMessage] = useState("");

  // fonction pour récupérer les albums avec fetch()
  const loadAlbums = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/albums"
      );

      // si la réponse n'est pas correcte, on déclenche une erreur
      if (!response.ok) {
        throw new Error("Impossible de charger les albums.");
      }

      const data = await response.json();

      // on ne garde que les 8 premiers albums pour un affichage plus propre
      setAlbums(data.slice(0, 8));
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // exécution automatique lors du premier affichage du composant
  useEffect(() => {
    loadAlbums();
  }, []);

  return (
    <section className="card-block">
      <div className="block-header">
        <div>
          <span className="tag fetch-tag">Fetch API</span>
          <h2>Albums récupérés avec fetch()</h2>
        </div>

        <button className="reload-button" onClick={loadAlbums}>
          Recharger
        </button>
      </div>

      <p className="intro-text">
        Ce composant utilise la fonction native <strong>fetch()</strong> pour
        récupérer une liste d’albums depuis une API publique.
      </p>

      {isLoading && <p className="loading-message">Chargement des albums...</p>}

      {errorMessage && (
        <p className="error-message">Erreur : {errorMessage}</p>
      )}

      {!isLoading && !errorMessage && (
        <div className="album-grid">
          {albums.map((album) => (
            <div key={album.id} className="album-card">
              <div className="album-number">#{album.id}</div>
              <h3>{album.title}</h3>
              <p>
                <strong>ID utilisateur :</strong> {album.userId}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default FetchData;