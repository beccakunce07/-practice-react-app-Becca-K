import React from "react";

const ProfileCard = ({name, age, bio}) => {
    return (
        <div className = 'profile-card'>
            <h1>{name}</h1>
            <ul>
                <li>Age: {age}</li>
                <li>Bio: {bio}</li>
            </ul>
        </div>
    )
}

export default ProfileCard;
