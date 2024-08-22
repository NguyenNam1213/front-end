import { useState } from "react";
import TopBar from "./scenes/global/TopBar";
import Home from "./page/FoodDetail";
import SideBar from "./scenes/global/SideBar";
// import { Table } from "@mui/material";
import Teacher from "./page/Teacher";
import AddNewTeacher from "./components/AddNewTeacher";
import { TeacherProvider } from "./TeacherContext";
import TeacherDetail from "./components/TeacherDetail";
import UserDashboard from "./page/UserDashboard";
import Table from "./page/Table"
// material UI imports
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import FaceIcon from "@mui/icons-material/Face";
import LockIcon from "@mui/icons-material/Lock";
import Switch from "@mui/material/Switch";
import Login from  "./scenes/global/login";
import Signup from  "./scenes/global/signup";


import "./App.css";

function App() {
  //user
  const [checked, setChecked] = useState(false);

  const handleChange = (event) => {
    setChecked(event.target.checked);
  };

  return (
    <TeacherProvider>
      <div className="app">
        {/* <Table></Table> */}
       
        <SideBar></SideBar> 
       
        <div className="content">
        <TopBar></TopBar>
        <Teacher></Teacher> 
        <TeacherDetail></TeacherDetail>
        <UserDashboard></UserDashboard>
        <AddNewTeacher></AddNewTeacher>
           </div>
      
    
       
      </div>
      <div className="user">
      <Paper elevation={3} style={{ padding: "10px", paddingBottom: "50px" }}>
        <div>
          {checked ? (
            <Chip
              icon={<LockIcon />}
              label="Log In"
              variant="outlined"
              color="info"
              style={{ color: "#4D44B5", borderColor:"#4D44B5"}}
            />
          ) : (
            <Chip
              icon={<FaceIcon />}
              label="Sign Up"
              variant="outlined"
              color="info"
              style={{ color: "#4D44B5", borderColor:"#4D44B5"}}
            />
          )}
          <br />

          <Switch
            checked={checked}
            onChange={handleChange}
            inputProps={{ "aria-label": "controlled" }}
            style={{ color: "#4D44B5", borderColor:"#4D44B5"}}
          />
        </div>

        {checked ? <Login /> : <Signup />}
      </Paper>
      </div>
    </TeacherProvider>
  );
}

export default App;
