import React from 'react';
import styles from './UserProfile.module.css';
const UserProfile = () => {
    return (
        <div className={styles.kartka}>
            <a href="https://pl.wikipedia.org/wiki/Harry_Maguire">Moje zdjecie</a> <br/>
            Imię: Harry Maguire <br/>
            Opis: Najlepszy obrońca na świecie.
        </div>
    );
};

export default UserProfile;