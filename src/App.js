import React, { useState } from "react";
import './App.css';
function App() {
  const userData = [
    { id: 1, name: "Jeel", age: 30 },
    { id: 2, name: "Yash", age: 20 },
    { id: 3, name: "Ashish", age: 24 },
    { id: 4, name: "Harshil", age: 22 },
    { id: 5, name: "Abhi", age: 20 },
    { id: 6, name: "Dubey", age: 65 },
    { id: 7, name: "Manish", age: 89 },
    { id: 8, name: "Vinay", age: 99 },
    { id: 9, name: "Vvv", age: 90 },
    { id: 10, name: "aaa", age: 78 },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [ageFilter, setAgeFilter] = useState("");

  // filtering + sorting logic
  const filterUsers = userData
    .filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((user) => {
      return ageFilter ? user.age >= parseInt(ageFilter) : true;
    })
    .sort((a, b) => {
      if (sortOrder === "asc") {
        return a.age - b.age;
      }
      if (sortOrder === "desc") {
        return b.age - a.age;
      }
      return 0;
    });

  return (
    <div style={{ padding: "20px" }}>
      <h2>User List</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Age Filter */}
      <input
        type="number"
        placeholder="Minimum age"
        value={ageFilter}
        onChange={(e) => setAgeFilter(e.target.value)}
        style={{ marginLeft: "10px" }}
      />

      {/* Sorting */}
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        style={{ marginLeft: "10px" }}
      >
        <option value="asc">Sort Asc</option>
        <option value="desc">Sort Desc</option>
      </select>

      {/* Display Users */}
      <ul>
        {filterUsers.map((user) => (
          <li key={user.id}>
            {user.name} - Age: {user.age}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
