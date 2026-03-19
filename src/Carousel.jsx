import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "./Carousel.css";
import slide1 from "./assets/slide1.png"
import slide2 from "./assets/slide2.png"
import slide3 from "./assets/slide3.png"

const Carousel = () => {
  return (
    <div id="carouselExample" className="carousel slide">

      {/* Indicators */}
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
      </div>

      {/* Slides */}
      <div className="carousel-inner">

        <div className="carousel-item active">
          <img src={slide1} className="carousel-img" alt="slide1" />
        </div>

        <div className="carousel-item">
          <img src={slide2} className="carousel-img" alt="slide2" />
        </div>

        <div className="carousel-item">
          <img src={slide3} className="carousel-img" alt="slide3" />
        </div>

      </div>

      {/* Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  );
};

export default Carousel;