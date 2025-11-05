import React from "react";
import flowerFlatDesign from "../../assets/flowerFlatDesign.png";
import wavesFlatDesign from "../../assets/wavesFlatDesign.png";
import geometricFlatDesign from "../../assets/geometricFlatDesign.png";
import ghostFlatDesign from "../../assets/ghostFlatDesign.png";
import minimalFlatDesign from "../../assets/minimalFlatDesign.png";
import "./TattooSlot.css";

const tattooOptions = [
  { name: "None", value: null },
  { name: "Flower", value: "flower", img: flowerFlatDesign },
  { name: "Waves", value: "waves", img: wavesFlatDesign },
  { name: "Geometric", value: "geometric", img: geometricFlatDesign },
  { name: "Ghost", value: "ghost", img: ghostFlatDesign },
  { name: "Minimal", value: "minimal", img: minimalFlatDesign },
];

const TattooSlot = ({ placement, selectedTattoo, onSelect }) => {
  const handleChange = (e) => {
    const value = e.target.value || null;
    onSelect(placement, value);
  };

  return (
    <div className="tattoo-slot">
      <label>{placement.toUpperCase()}</label>
      <select value={selectedTattoo || ""} onChange={handleChange}>
        {tattooOptions.map((opt) => (
          <option key={opt.value || "none"} value={opt.value || ""}>
            {opt.name}
          </option>
        ))}
      </select>
      {selectedTattoo && (
        <img
          src={
            tattooOptions.find((opt) => opt.value === selectedTattoo)?.img
          }
          alt={`${selectedTattoo} tattoo preview`}
          className="tattoo-preview"
        />
      )}
    </div>
  );
};

export default TattooSlot;
