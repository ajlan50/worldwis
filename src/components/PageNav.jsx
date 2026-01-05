import { NavLink } from 'react-router';
import { useFeckAuth } from '../contexts/FackAuth';
import Logo from './Logo';
import styles from './PageNav.module.css';

const PageNav = () => {
        const {isAuthanticated} = useFeckAuth()
    return (
        <nav className={styles.nav}>
            <Logo/>
            <ul>
                <li>
                    <NavLink to="/pricing"> Pricing</NavLink>
                </li>
                <li>
                    <NavLink to="/product"> Product </NavLink>
                </li>
                {
!isAuthanticated &&
                    <li>
                    <NavLink to="/login" className={styles.ctaLink}>
                        Login
                    </NavLink>
                </li>
                }
            </ul>
        </nav>
    );
};

export default PageNav;
