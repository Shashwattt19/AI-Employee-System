import { useState } from "react";
import axios from "axios";

function SearchFilter() {

    const [department, setDepartment] = useState("");

    const [employees, setEmployees] = useState([]);

    const searchEmployee = async () => {

        const res = await axios.get(
            `http://localhost:5000/api/employees/search?department=${department}`
        );

        setEmployees(res.data);
    };

    return (

        <div>

            <h2>Search Employee</h2>

            <input
                type="text"
                placeholder="Department"
                onChange={(e) =>
                    setDepartment(e.target.value)
                }
            />

            <button onClick={searchEmployee}>
                Search
            </button>

            {
                employees.map((emp) => (

                    <div key={emp._id}>

                        <h3>{emp.name}</h3>

                    </div>
                ))
            }

        </div>
    );
}

export default SearchFilter;