
function Navbar() {
    return (
        <div className="navbar">
            <div className="navbar--s1">
                <h1 className="navbar--s1__title">VRTN Group of<br></br> Education</h1>
            </div>

            <div className="navbar--s2">
                <i className="fa-solid fa-magnifying-glass"></i>
                <select className="navbar--s2__input" name="">
                    <option value="">Search for anything here. Tech, Business, Art..</option>
                    <option value="2023 python Data Visaulisation Masterclass">2023 python Data Visaulisation Masterclass
                    </option>
                    <option value="Web Development Bootcamp 2023 | Advance">Web Development Bootcamp 2023 | Advance</option>
                    <option value="Master UI/Ux Designing with Figma">Master UI/Ux Designing with Figma</option>
                    <option value="Basic to Advance Java Core Training">Basic to Advance Java Core Training</option>
                </select>
            </div>

            <div class="navbar--s3">
                <p>Trending <br></br> Courses</p>
                <p>My <br></br>Learning</p>
                <i className="fa-solid fa-cart-arrow-down" style={{ color: "rgb(14, 14, 14)" }}></i>
                <i className="fa-solid fa-bell" style={{ color: "rgb(14, 14, 14)" }}></i>
                <i className="fa-solid fa-user" style={{ color: "rgb(14, 14, 14)" }}></i>
            </div>
        </div>
    )
}

export default Navbar