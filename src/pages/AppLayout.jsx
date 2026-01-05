import styles from './AppLayout.module.css';

const AppLayout = ({ children }) => {
  return <div className={styles.app}>{children}</div>;
};

export default AppLayout;
