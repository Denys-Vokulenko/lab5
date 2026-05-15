import clsx from "clsx"
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className={clsx("header", "container")}>
        <h1>
            <Link to="/">
                <img src="/svg/logo.svg" alt="polar express logo" />
            </Link>
        </h1>
        <nav className="nav">
            <menu className={clsx("menu", "menu__links")}>
                <li><Link className="navigation_link" to="/tracking">Tracking</Link></li>
                <li><Link className="navigation_link" to="/shipping">Shipping</Link></li>
                <li><Link className="navigation_link" to="/services">Services</Link></li>
            </menu>

            <menu className={clsx("menu", "menu__icons")}>
                <li><img src="/svg/glass.svg" alt="glass" /></li>
                <li><img src="/svg/usa_flag.svg" alt="usa flag" /></li>
                <li><img src="/svg/figure.svg" alt="figure" /></li>
            </menu>
        </nav>
    </header>
  )
}
