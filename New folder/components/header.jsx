import "../src/app.css";
import Container from "./container";
import React from "react";

const Header = ({ section, setsection }) => {
  return (
    <>
      <div className="Header">
        <Container>
          <div className="header-content">
            <div className="logo">
              To<span>D</span>o
            </div>
            <nav>
              <div
                onClick={() => {
                  setsection("home");
                }}
                style={{
                  color: section === "home" ? "blue" : "black",
                  cursor: "pointer",
                }}
              >
                Home
              </div>
              <div
                style={{
                  color: section === "about" ? "blue" : "black",
                  cursor: "pointer",
                }}
                onClick={() => {
                  setsection("about");
                }}
              >
                About
              </div>
            </nav>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Header;
