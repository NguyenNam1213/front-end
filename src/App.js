import TopBar from "./scenes/global/TopBar";
import Home from "./page/Home"
import Table1 from "./page/Table_Meeting"
import { Route, Routes } from "react-router-dom";
import { MeetingProvider } from "./MeetingContext";
import Calendar from "./component/Calendar";
import Finance from "./page/Finance";
import Employee from "./page/Employee";
import { EmployeeProvider } from "./EmployeeContext";
import AddNewEmployee from "./components/AddNewEmployee";
import UserDashboard from "./page/UserDashboard";
import Register from "./Register";
import Activities from "./component/Activities";
function App() {
  return (
    <div className="app">
      <EmployeeProvider>
        <MeetingProvider>
          <Routes>
            <Route path="/Register" element={<Register />} />
            <Route path="/User" element={<UserDashboard />} />
            <Route path="/AddNewEmployee" element={<AddNewEmployee />} />
            <Route path="/Employee" element={<Employee />}></Route>
            <Route path="/" element={<Home />} />
            <Route path="/Meeting" element={<Table1 />} />
            <Route path="/Finance" element={<Finance />} />
            <Route path="/Event" element={<Calendar />}></Route>
            <Route path="/Activity" element={<Activities></Activities>}></Route>
          </Routes>
        </MeetingProvider>
      </EmployeeProvider>
    </div>
  );
}

export default App;
