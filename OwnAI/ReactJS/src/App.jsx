import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import PurchaseOrderForm from "./components/PurchaseOrderForm";

function App() {
  return (
    <>
      <div className="container">
        <div className="card shadow-lg my-5 ">
          <PurchaseOrderForm />
        </div>
      </div>
    </>
  );
}

export default App;
