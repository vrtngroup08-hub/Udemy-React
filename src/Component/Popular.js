//images p1-p8
import six from "../assets/images/p1.jpg";
import seven from "../assets/images/p2.jpg";
import eight from "../assets/images/p3.jpg";
import nine from "../assets/images/p4.jpg";
import ten from "../assets/images/p5.jpg";
import eleven from "../assets/images/p6.jpg";
import twelve from "../assets/images/p7.jpg";
import thirdteen from "../assets/images/p8.jpg";



// Popular Section
function Popular() {
    return (
        <div className="popular">
            <h1 className="popular__title">Most Popular</h1>
            <p className="popular__title">Pick the best fit</p>

            <div className="popular__container">

                <div className="popular-card">
                    <img style={{ marginLeft: "0px" }} src={ten} alt="python" />
                    <h3>2026 Fundamental of python<br></br>Masterclass</h3>
                    <p>Col Steele</p>
                    <p>4.9 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>

                <div class="popular-card">
                    <img style={{ marginLeft: "0px" }} src={thirdteen} alt="web development" />
                    <h3>Web Development<br></br>Bootcamp 2023 | Advance</h3>
                    <p>Col Steele</p>
                    <p>3.2 ⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>

                <div class="popular-card">
                    <img style={{ marginLeft: "0px" }} src={eight} alt="python data" />
                    <h3>2023 python Data<br></br>Visaulisation Masterclass</h3>
                    <p>Col Steele</p>
                    <p>4.8 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>

                <div class="popular-card">
                    <img style={{ marginLeft: "0px" }} src={twelve} alt="UI/UX" />
                    <h3>Master in Data Science<br></br>Figma</h3>
                    <p>Col Steele</p>
                    <p>4.8 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>

                <div class="popular-card">
                    <img style={{ marginLeft: "0px" }} src={nine} alt="java core" />
                    <h3>Basic to Advance Java Core<br></br>Training</h3>
                    <p>Col Steele</p>
                    <p>4.9 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>

                <div class="popular-card">
                    <img style={{ marginLeft: "0px" }} src={seven} alt="figma" />
                    <h3>Master UI/Ux Designing with<br></br>Figma</h3>
                    <p>Col Steele</p>
                    <p>4.9 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>

                <div class="popular-card">
                    <img style={{ marginLeft: "0px" }} src={six} alt="figma" />
                    <h3>Master UI/Ux Designing with<br></br>Figma</h3>
                    <p>Col Steele</p>
                    <p>4.9 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>

                <div class="popular-card">
                    <img style={{ marginLeft: "0px" }} src={eleven} alt="master UI/UX" />
                    <h3>Master UI/Ux Designing with<br></br>Figma</h3>
                    <p>Col Steele</p>
                    <p>4.9 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>
            </div>
        </div>
    )
}

export default Popular