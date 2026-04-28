import { useState } from "react";

const Rating = () => {
    const stars = Array.from({length: 5}, (_, i) =>  i+1 )

    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    const clicked = (star) => {
        console.log('clicked: ', star);
    }
    const hovered = (direction, star) => {
        console.log('Direction!: ', direction, star);

    }

    return <div className="rating-container">
        <h2>Rate Your Experience</h2>
        <div className="stars">
        { stars.map((star) => (
        <span
            key={star}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(star)}
            className="star">
                {'\u2605'}
            </span>

        ))}
        </div>
    </div>;
}

export default Rating;
