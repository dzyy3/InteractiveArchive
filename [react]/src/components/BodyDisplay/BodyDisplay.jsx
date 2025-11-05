import React from "react";
import "./BodyDisplay.css";
import humanBodyNoTattoo from "../../assets/humanBodyNoTattoo.png";
import humanBodyFlowerNeck from "../../assets/humanBodyFlowerNeck.png";
import humanBodyWavesNeck from "../../assets/humanBodyWavesNeck.png";
import humanBodyGeometricNeck from "../../assets/humanBodyGeometricNeck.png";
import humanBodyGhostNeck from "../../assets/humanBodyGhostNeck.png";
import humanBodyMinimalNeck from "../../assets/humanBodyMinimalNeck.png";

const BodyDisplay = ({ selectedTattoos }) => {
  // Map tattoo choice to body image
  const neckImageMap = {
    flower: humanBodyFlowerNeck,
    waves: humanBodyWavesNeck,
    geometric: humanBodyGeometricNeck,
    ghost: humanBodyGhostNeck,
    minimal: humanBodyMinimalNeck,
  };

  const baseImage = humanBodyNoTattoo;
  const neckTattoo = selectedTattoos.neck ? neckImageMap[selectedTattoos.neck] : null;

  return (
    <div className="body-display">
      <img src={baseImage} alt="Base Human Body" className="body-image" />
      {neckTattoo && (
        <img src={neckTattoo} alt="Neck Tattoo" className="tattoo-overlay" />
      )}
      {/* You can add more overlays later for rib, wrist, etc. */}
    </div>
  );
};

export default BodyDisplay;
