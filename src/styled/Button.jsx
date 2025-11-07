import React from 'react';
import styles from './Button.module.css';
const Button = () => {
    return (
        <div>
            <button className={styles.primary}>Primary</button>
            <button className={styles.secondary}>Secondary</button>
        </div>
    );
};

export default Button;