import { useState } from "react";
import styles from "./styles.module.css";
function Rating() {
  const [rating, setRating] = useState(0);
  const ratingList = [
    "https://www.clipartmax.com/png/small/297-2970338_rating-2-out-of-5-gold-stars.png",
    "https://www.clipartmax.com/png/small/73-731815_stars-clipart-2-5-star-rating.png",
    "https://www.clipartmax.com/png/small/67-676956_out-of-3-out-of-5-star-rating.png",
    "https://www.clipartmax.com/png/small/67-676995_5-star-rating-png.png",
  ];
  return (
    <div className={styles.ratingContainer}>
      <img src={ratingList[rating]} alt="Rating" />

      <button onClick={() => setRating(3)}>Отлично</button>

      <button onClick={() => setRating(2)}>Хорошо</button>

      <button onClick={() => setRating(1)}>Приемлемо</button>

      <button onClick={() => setRating(0)}>Плохо</button>
    </div>
  );
}
export default Rating;
