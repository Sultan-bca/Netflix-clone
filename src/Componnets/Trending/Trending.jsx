import React, { useRef } from "react";
import "./Trending.css";

import movie1 from "../../assets/movie1.webp";
import movie4 from "../../assets/movie4.webp";
import movie5 from "../../assets/movie5.webp";
import movie2 from "../../assets/movie13.jpeg";
import movie3 from "../../assets/movie3.webp";
import movie6 from "../../assets/movie6.jpg";
import movie7 from "../../assets/movie10.jpg";
import movie8 from "../../assets/movie8.jpg";
import movie9 from "../../assets/movie9.jpg";
import movie10 from "../../assets/movie7.jpg";
import movie11 from "../../assets/movie11.jpeg";
import movie12 from "../../assets/movie12.jpeg";

const movies = [
  movie1, movie2, movie3, movie4, movie5, movie6,
  movie7, movie8, movie9, movie10, movie11, movie12,
];

const CARD_WIDTH = 216; // 200px card + 16px gap
const SCROLL_AMOUNT = CARD_WIDTH * 5.5; // Netflix-style scroll

const Trending = () => {
  const rowRef = useRef(null);

  const scrollRight = () => {
    rowRef.current.scrollBy({
      left: SCROLL_AMOUNT,
      behavior: "smooth",
    });
  };

  const scrollLeft = () => {
    rowRef.current.scrollBy({
      left: -SCROLL_AMOUNT,
      behavior: "smooth",
    });
  };

  return (
    <section className="trending">
      <h2>Trending Now</h2>

      <div className="trending-wrapper">
        <button className="arrow left-arrow" onClick={scrollLeft}>
          ❮
        </button>

        <div className="trending-row" ref={rowRef}>
          {movies.map((movie, index) => (
            <div className="trending-card" key={index}>
              <img src={movie} alt={`movie-${index}`} />
            </div>
          ))}
        </div>

        <button className="arrow right-arrow" onClick={scrollRight}>
          ❯
        </button>
      </div>
    </section>
  );
};

export default Trending;
