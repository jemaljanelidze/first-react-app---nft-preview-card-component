import "./App.css";
import CardImage from "./components/cardImage/cardImage.jsx";
import CardBody from "./components/cardBody/cardBody.jsx";
import CardCreator from "./components/cardCreator/cardCreator.jsx";

function App() {
  return (
    <main>
      <div className="card">
        <CardImage />
        <CardBody />
        <CardCreator />
      </div>
    </main>
  );
}

export default App;
