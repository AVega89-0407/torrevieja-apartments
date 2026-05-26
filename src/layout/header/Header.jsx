import styles from "../header/header.module.css";
import routes from "../../routes";
import logo from "../../assets/logo.svg";

import { NavLink } from "react-router";

export default function Header() {
  return (
    <>
      <header className={styles.header}>
        <img src={logo} alt="Torrevieja Apartments" className={styles.logo} />
        <nav>
        {routes
          .filter(x => x.label) // Only include routes with a label
          .map(({ path, label }) => (
            <NavLink to={path} key={path}
              className={({ isActive }) => `${isActive ? styles.active : undefined} ${styles.navlink}`}>
            {label}
          </NavLink>
        ))}
      </nav>
      </header>
    </>
  )
}