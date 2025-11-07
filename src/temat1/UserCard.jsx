import React from 'react';

const UserCard = (props) => {
    return (
        <div>
            <span id="juserkard"> <h2>Nazywam sie {props.imie}, mam {props.wiek} lat, mieszkam w {props.miasto}</h2></span>
        </div>
    );
};

export default UserCard;