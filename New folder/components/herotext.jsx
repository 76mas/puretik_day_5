import Container from "./container";
import React from "react";

const HeroText = ({ h, p }) => {
  return (
    <>
      <div className="Hero-text">
        <Container>
          <div className="hero-content">
            <h1>{h}</h1>
            <p>{p}</p>
          </div>
        </Container>
      </div>
    </>
  );
};

export default HeroText;
