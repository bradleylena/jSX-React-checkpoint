// src/App.js
import React from "react";
import { Card } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

import "bootstrap/dist/css/bootstrap.min.css";

const firstName = "Bradley"; // change to "" if you want to test "Hello, there!"

function App() {
  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <Card className="shadow-lg">
        <Card.Body>
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      {/* <div className="text-center mt-3">
        <h3>Hello, {firstName ? firstName : "there"}!</h3>
        {firstName && (
          <img
            src="https://media.giphy.com/media/ASd0Ukj0y3qMM/giphy.gif"
            alt="hello"
            style={{ width: "150px", marginTop: "10px" }}
          />
        )}
      </div> */}
    </div>
  );
}

export default App;
