//import Images
import one from "../assets/images/saleimage.jpg";
import two from "../assets/images/img1.jpg";
import three from "../assets/images/img2.jpg";
import four from "../assets/images/img3.jpg";
import five from "../assets/images/img4.jpg";



// Recommended
function Recommended() {
    return (
        <div className="recommended">
            <h1 className="recommended__title">Recommended for You</h1>
            <p>Pick the best fit</p>

            <div className="recommened__container">

                <div className="course-card">
                    <img style={{ marginLeft: "0px" }} src={three} alt="pythoncard" />
                    <h3>2023 python Data Visaulisation Masterclass</h3>
                    <p>Col Steele</p>
                    <p>4.9 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>

                <div className="course-card">
                    <img style={{ marginLeft: "0px" }} src={five} alt="webdevelopment" />
                    <h3>Web Development Bootcamp 2023 | Advance</h3>
                    <p>Col Steele</p>
                    <p>3.2 ⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>

                <div className="course-card">
                    <img style={{ marginLeft: "0px" }} src={four} alt="UI/UX design" />
                    <h3>Master UI/Ux Designing with Figma</h3>
                    <p>Col Steele</p>
                    <p>4.8 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>

                <div className="course-card">
                    <img style={{ marginLeft: "0px" }} src={two} alt="java Training" />
                    <h3>Basic to Advance Java Core Training</h3>
                    <p>Col Steele</p>
                    <p>4.8 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>
                </div>
            </div>
        </div>
    )
}

export default Recommended