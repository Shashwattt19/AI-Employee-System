import { useEffect, useState } from "react";
import axios from "axios";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);

    const [newScore, setNewScore] = useState("");

    useEffect(() => {

        fetchEmployees();

    }, []);

    const fetchEmployees = async () => {

        const res = await axios.get(
            "http://localhost:5000/api/employees"
        );

        setEmployees(res.data);
    };

    // DELETE EMPLOYEE
    const deleteEmployee = async (id) => {

        try {

            await axios.delete(
                `http://localhost:5000/api/employees/${id}`
            );

            alert("Employee Deleted");

            fetchEmployees();

        } catch (error) {

            console.log(error);
        }
    };

    // UPDATE SCORE
    const updateScore = async (id) => {

        try {

            await axios.put(
                `http://localhost:5000/api/employees/${id}`,
                {
                    performanceScore: newScore
                }
            );

            alert("Score Updated");

            fetchEmployees();

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div>

            <h2>Employee List</h2>

            {
                employees.map((emp) => (

                    <div
                        key={emp._id}
                        className="employee-card"
                    >

                        <h3>{emp.name}</h3>

                        <p>
                            Department:
                            {emp.department}
                        </p>

                        <p>
                            Performance Score:
                            {emp.performanceScore}
                        </p>

                        <p>
                            Experience:
                            {emp.experience} years
                        </p>

                        <input
                            type="number"
                            placeholder="New Score"
                            onChange={(e) =>
                                setNewScore(e.target.value)
                            }
                        />

                        <br />

                        <button
                            onClick={() =>
                                updateScore(emp._id)
                            }
                        >
                            Update Score
                        </button>

                        <button
                            onClick={() =>
                                deleteEmployee(emp._id)
                            }
                        >
                            Delete
                        </button>

                    </div>
                ))
            }

        </div>
    );
}

export default EmployeeList;