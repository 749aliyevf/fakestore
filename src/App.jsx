import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./public/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import Product from "./public/Product";

function App() {
  return (
    <>
      <Router>
        <Routes>
          {}
          <Route path="/" element={<Home />} />
          {}
          <Route path="/product/:id" element={<Product />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
