import { Link } from "react-router-dom"
function NavBar(){
    return(
        <div className="text-center mb-3 justify-content-between">
         <Link to="/todo">ToDo</Link><br/>
         <Link to="/cardcon">CardCon</Link>
        </div>
    )
}
export default NavBar
