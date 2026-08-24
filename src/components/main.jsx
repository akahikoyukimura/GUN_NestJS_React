import React from "react";
import "./../pages/Home.css";

const Home = () => {
  return (
    <div className="home-section">
      <div className=" text-white border-0 home-img">
        <div className="card-img-overlay d-flex align-items-center">
          <div className="container">
            <div className="b-title">
              <img
                src="./assets/guns.png"
                alt="Logo"
                className="img-fluid guns mr-3"
              />
              <img
                src="./assets/collection.png"
                alt="Logo"
                className="img-fluid collection"
              />
            </div>

            <p className="card-text fs-5 d-none d-sm-block">
              This is a wider card with supporting text below as a natural
              lead-in to additional content.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
