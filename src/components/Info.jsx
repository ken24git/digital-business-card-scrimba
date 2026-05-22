import img from "../assets/jerma.png"
import "../styles/Info.css"
import EmailLogo from "../assets/email.svg"
import LinkedInLogo from "../assets/linkedin.svg"

export default function Info()
{
    return (
        <>
            <img className="photo" src={img} />
            <div className="info">
                <div className="personal-introduction">
                    <h1 className="name">Jeremy Elbertson</h1>
                    <p className="occupation">Professional E-clown</p>
                    <p className="website">twitch.tv/jerma985</p>
                </div>
                <div className="btn-section">
                    <button className="info-btn" id="email"><img src={EmailLogo} /><span>Email</span></button>
                    <button className="info-btn" id="linkedin"><img src={LinkedInLogo} /><span>LinkedIn</span></button>
                </div>
            </div>
        </>
    )
}