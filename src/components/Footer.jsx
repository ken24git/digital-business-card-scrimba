import "../styles/Footer.css"
import Twitter from "../assets/twitter.svg"
import Facebook from "../assets/facebook.svg"
import Instagram from "../assets/instagram.svg"
import Github from "../assets/github-cropped.svg"

export default function Footer()
{
    return (
        <footer>
            <img className="footer-logo" src={Twitter} alt="twitter logo"/>
            <img className="footer-logo" src={Facebook} alt="facebook logo" />
            <img className="footer-logo" src={Instagram} alt="instagram logo" />
            <img className="footer-logo" src={Github} alt="github logo" />
        </footer>
    )
}