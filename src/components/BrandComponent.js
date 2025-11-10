import React from "react";
import "./BrandComponent.css";

const BrandComponent = () => {
  return (
    <div className="brand-container">
      <h2 className="brand-title">The brand</h2>
      <div className="image-wrapper">
        <video
          className="brand-image desktop-only"
          autoPlay
          loop
          muted
          playsInline
          src="https://media.tikamoon.com/video/upload/f_auto:video/q_auto:best/w_1400/v1753278628/website/editorial/HP_video_marque_desk_UK"
          poster="https://media.tikamoon.com/video/upload/f_auto/q_auto:best/w_1440/v1753278628/website/editorial/HP_video_marque_desk_UK"
        />
      </div>
    </div>
  );
};

export default BrandComponent;
