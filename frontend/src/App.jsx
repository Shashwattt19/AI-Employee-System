import EmployeeForm from "./components/EmployeeForm.jsx";
import EmployeeList from "./components/EmployeeList.jsx";
import SearchFilter from "./components/SearchFilter.jsx";
import Recommendation from "./components/Recommendation.jsx";

function App() {

  return (

    <div className="container">

      <h1 className="title">
        AI Employee Management System
      </h1>

      <div className="card">
        <EmployeeForm />
      </div>

      <div className="card">
        <EmployeeList />
      </div>

      <div className="card">
        <SearchFilter />
      </div>

      <div className="card">
        <Recommendation />
      </div>

    </div>
  );
}

export default App;