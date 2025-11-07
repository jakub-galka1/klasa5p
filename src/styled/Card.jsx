import React from 'react';
import styles from './Card.module.css';
const Card = () => {
    return (
        <div>
            <h2 className={styles.ha2}>Dzien dobry</h2>
            <p className={styles.paragraf}>Witamy w MECHANIAKu</p>
            <button className={styles.baton}>Nie dziekuje</button>
        </div>
    );
};

export default Card;