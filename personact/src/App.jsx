import React, { useState } from "react";
import PersonForm from "./Components/PersonForm.jsx";
import PersonList from "./Components/PersonList.jsx";
import "./App.css";

function App() {
  const [people, setPeople] = useState([]);

  const addPerson = (person) => {
    setPeople([...people, { ...person, id: Date.now() }]);
  };

  const updatePerson = (id, updatedPerson) => {
    setPeople(people.map((p) => (p.id === id ? updatedPerson : p)));
  };

  const deletePerson = (id) => {
    setPeople(people.filter((p) => p.id !== id));
  };

  return (
    <div className="app-container">
      <div className="content">          
        <div className="form">
          <h1>PUT INFOR HERE</h1>
          <PersonForm addPerson={addPerson} />
        </div>

        <div className = "list">
          <h1>PEOPLE LIST</h1>
          <div className = "liststuff">
          <PersonList
            people={people}
            updatePerson={updatePerson}
            deletePerson={deletePerson}
          />
          </div>
        </div> 
      </div>
    </div>
  );
}

export default App;
