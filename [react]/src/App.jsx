// Tutorials: 
// https://www.youtube.com/watch?v=s2skans2dP4&t=50s
// https://www.youtube.com/watch?v=wIyHSOugGGw&t=29s
// https://react.dev/reference/react-dom


import React, { useState } from "react";
import BodyDisplay from "./components/BodyDisplay/BodyDisplay.jsx";
import TattooSelector from "./components/TattooSelector/TattooSelector.jsx";
import "./App.css"; // no need for "../src"

const App = () => {
  const [selectedTattoos, setSelectedTattoos] = useState({
    neck: null,
    rib: null,
    wrist: null,
    upperLeg: null,
    lowerLeg: null,
  });

  const [character, setCharacter] = useState("Alex"); // default to female

  const handleTattooSelect = (placement, tattoo) => {
    setSelectedTattoos({ ...selectedTattoos, [placement]: tattoo });
  };

  return (
    <div className="app-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <h1 className="nav-title">  ࣪ ˖☆ ࣪⭑ ݁˖ .☆ . ݁ ˖ ☆⊹ ࣪ ┆ ˖ ࣪⊹ ࣪ ★ ⋆.˚  ⊹ ࣪  Tattoo Body Mapper ࣪ ˖⋆˚★ ₊ ⊹　  ࣪˖ ࣪ ₊  ࣪ ˖. ݁⊹ ࣪˖　࣪ ˖　.  ݁  ݁　. 
        </h1>
        <div className="nav-links">
          <button
            className={`nav-link ${character === "Alex" ? "active" : ""}`}
            onClick={() => setCharacter("Alex")}
          >
            Alex
          </button>
          <button
            className={`nav-link ${character === "orion" ? "active" : ""}`}
            onClick={() => setCharacter("orion")}
          >
            Orion
          </button>
        </div>
      </nav>

      {/* Main Layout */}
      <div className="main-content">
        <BodyDisplay selectedTattoos={selectedTattoos} character={character} />
        <div className="right-panel">
          <h2 className="page-title">
            {character === "Alex"
              ? "Alex's Tattoo Layout ᯓ★"
              :"Orion’s Tattoo Layout  ݁₊ ⊹ . ݁˖ . ݁·ꕤ"}
          </h2>
          <TattooSelector
            selectedTattoos={selectedTattoos}
            onSelect={handleTattooSelect}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
