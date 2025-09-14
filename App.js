import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";
import StoreList from "./StoreList";

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <nav style={{ margin: "10px" }}>
        <Link to="/login" style={{ margin: "10px" }}>Login</Link>
        <Link to="/signup" style={{ margin: "10px" }}>Signup</Link>
      </nav>

      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup />} />
        {user && <Route path="/stores" element={<StoreList user={user} />} />}
        <Route path="/" element={<h2>Welcome! Please Login or Signup.</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
