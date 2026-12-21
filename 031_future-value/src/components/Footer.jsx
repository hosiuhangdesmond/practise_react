import "./Footer.css";

const currentYear = new Date().getFullYear();

const Footer = ({appName}) => {
    return (
        <footer className="footer">
            <small>
                &copy; {currentYear} {appName}. All rights reserved.
            </small>
        </footer>
    );
};

export default Footer;

