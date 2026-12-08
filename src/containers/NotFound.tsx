import { Link } from "react-router-dom";
const NotFound=()=>{
    return(
        <div className="lg:ml-64 p-8 h-screen flex flex-col items-center justify-center text-center">
            Not Found Page
            <Link to="/add-product" className="bg-primary text-neutral mt-5 p-3 rounded-lg">click here to go back to add product page</Link>
        </div>
    )
}
export default NotFound;
