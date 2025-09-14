import React, { useState } from "react";

export default function StoreList({ user, onLogout }) {
  const [stores, setStores] = useState([
    { id: 1, name: "Tech Hub", address: "NYC", rating: 4, userRating: null },
    { id: 2, name: "Book World", address: "LA", rating: 3, userRating: null },
  ]);

  const handleRate = (id, rating) => {
    setStores((prev) =>
      prev.map((store) =>
        store.id === id ? { ...store, userRating: rating } : store
      )
    );
  };

  return (
    <div>
      <h2>Welcome {user.role}</h2>
      <button onClick={onLogout}>Logout</button> {/* ✅ logout button */}
      {stores.map((s) => (
        <div
          key={s.id}
          style={{ border: "1px solid black", margin: "10px", padding: "10px" }}
        >
          <h3>{s.name}</h3>                  {/* ✅ Store Name */}
          <p>{s.address}</p>                 {/* ✅ Address */}
          <p>Overall Rating: {s.rating}</p>  {/* ✅ Overall Rating */}
          {user.role === "USER" && (
            <div>
              <p>Your Rating: {s.userRating ?? "Not rated"}</p> {/* ✅ User's Submitted Rating */}
              <select
                value={s.userRating || ""}
                onChange={(e) => handleRate(s.id, Number(e.target.value))}
              >
                <option value="">Rate</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select> {/* ✅ Option to submit/modify rating */}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
