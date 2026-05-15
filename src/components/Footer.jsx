import clsx from "clsx"

export default function Footer() {
  return (
    <footer className={clsx("footer", "container")}>
        <div className="customer-service__wrapper">
            <h3 className="footer-header">Customer Service</h3>
            <menu className={clsx("footer-menu", "customer-service")}>
                <li>
                    <a className="footer-menu__link" href="#">Help center</a>
                </li>
                <li>
                    <a className="footer-menu__link" href="#">Claims Support</a>
                </li>
            </menu>
           
            <h3 className={clsx("footer-header", "social-header")}>Follow PolarExpress</h3>
            <menu className="footer-social-menu">
                <li>
                    <a href="#"><img src="/svg/footer-facebook.svg" alt="facebook" /></a>
                </li>
                <li>
                    <a href="#"><img src="/svg/footer-youtube.svg" alt="youtube" /></a>
                </li>
                <li>
                    <a href="#"><img src="/svg/footer-twitter.svg" alt="twitter" /></a>
                </li>
                <li>
                    <a href="#"><img src="/svg/footer-linkedin.svg" alt="linkedin" /></a>
                </li>
            </menu>
        </div>

        <div className="site__wrapper">
            <h3 className="footer-header">This Site</h3>
            <menu className="footer-menu">
                <li><a className="footer-menu__link" href="#">Tracking</a></li>
                <li><a className="footer-menu__link" href="#">Shipping</a></li>
                <li><a className="footer-menu__link" href="#">Services</a></li>
            </menu>
        </div>
        
        <div className="company-info__wrapper">
            <h3 className="footer-header">Company Info</h3>
            <menu className="footer-menu">
                <li>
                    <a className="footer-menu__link" href="#">
                        About PE <img src="/svg/redirection.svg" alt="redirection" />
                    </a>
                </li>
                <li>
                    <a className="footer-menu__link" href="#">
                        Media Relations <img src="/svg/redirection.svg" alt="redirection" />
                    </a>
                </li>
                <li>
                    <a className="footer-menu__link" href="#">
                        Investor Relations <img src="/svg/redirection.svg" alt="redirection" />
                    </a>
                </li>
                <li><a className="footer-menu__link" href="#">Careers</a></li>
            </menu>
        </div>
    </footer>
  )
}
