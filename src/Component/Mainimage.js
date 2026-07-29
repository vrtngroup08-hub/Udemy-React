import one from "../assets/images/saleimage.jpg";

// Sale Image 
function Mainimage() {
    return (
        <div className="sale--image">
            <img src={one} alt="Sale Image"/>
            <p className="sale--image__desc">Learn essential career and life skills</p>
        </div>
    )
}

export default Mainimage