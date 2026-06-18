import axios from "axios";
import { useState } from "react";
function Axios() {
    const [items, setItem] = useState[{}];
    axios.get("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            { setItem }
        })

    return (
        <div className="card card-body ">
            <h2>Items List</h2>
            <ul>
                {items.map(items => (
                    <li key={items.id}>{items.name}</li>
                ))}
            </ul>
        </div>
    )
}
export default Axios;