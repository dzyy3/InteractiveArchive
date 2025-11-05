import React from "react";
import TattooSlot from "../TattooSlot/TattooSlot.jsx";
import "../TattooSelector/TattooSelector.css";

const placements = ["neck", "rib", "wrist", "upperLeg", "lowerLeg"];

const TattooSelector = ({ selectedTattoos, onSelect }) => {
  return (
    <div className="tattoo-selector">
      <h2>Select Tattoo Placement</h2>
      {placements.map((placement) => (
        <TattooSlot
          key={placement}
          placement={placement}
          selectedTattoo={selectedTattoos[placement]}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export default TattooSelector;
