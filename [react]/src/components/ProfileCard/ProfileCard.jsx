import './ProfileCard.css';
import { useState } from 'react';

function ProfileCard(props) {
    //deffining our likes variable to keep track of number of likes for each profile card
    const [likes, setLikes] = useState(0);

    return (
        <div class="profile-card">
            <img src={props.image || props.img}/>
            <h1>Donut: {props.donutName}</h1>
            <h2>Fun Fact: {props.fact}</h2>
            <button onClick={() => setLikes(likes + 1)}>
                Digi Donuts eaten 🍩: {likes}
            </button>
        </div>
    );
}

export default ProfileCard;