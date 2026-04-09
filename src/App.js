import "./App.css";
import FetchData from "./FetchData";
import AxiosData from "./AxiosData";

function App() {
  return (
    <div className="app-container">
      <header className="main-header">
        <h1>TP 8 - Consommer une API avec React</h1>
        <p>
          Comparaison entre <strong>fetch()</strong> et <strong>axios</strong>
          avec deux exemples différents et une présentation plus moderne.
        </p>
      </header>

      <main className="sections-wrapper">
        <FetchData />
        <AxiosData />
      </main>
    </div>
  );
}

export default App;