import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CustomerList from "./components/Customers";
import AddressList from "./components/Addresses";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/customers">Customers</Link> |{" "}
        <Link to="/addresses">Addresses</Link>
      </nav>

      <Routes>
        <Route path="/customers" element={<CustomerList />} />
        <Route path="/addresses" element={<AddressList />} />
      </Routes>
    </Router>
  );
}

export default App;
