import React from 'react';
import logo from '/logo.png';
import styles from './Logo.module.css';
import {Link} from 'react-router';

const Logo = () => {
    return (
        <div>
            <Link to="/">
                <img src={logo} alt="WorldWise logo" className={styles.logo}/>
            </Link>
        </div>
    );
};

export default Logo;
