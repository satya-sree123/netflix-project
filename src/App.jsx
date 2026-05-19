import Cards from "./component/process";
import "./App.css";

function App() {
  return (
    <>
      <section className="column-3">
        <div className="container-fluid">
          <div className="row">
            <Cards />
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
