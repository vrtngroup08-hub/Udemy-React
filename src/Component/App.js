//import Component
import Navbar from "../Component/Navbar";
import Categories from "../Component/Categories";
import Mainimage from "../Component/Mainimage";
import Recommended from "../Component/Recommended";
import Topic from "../Component/Topic";
import Popular from "../Component/Popular";
import Footer from "../Component/Footer";


function App() {
    return (
        <div>
            <Navbar></Navbar>
            <Categories></Categories>
            <Mainimage></Mainimage>
            <Recommended></Recommended>
            <Topic></Topic>
            <Popular></Popular>
            <Footer></Footer>
        </div>
    )
}

export default App