import React, { useContext, useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "../css/AddNewEmployee.css";
import { EmployeeContext } from "../EmployeeContext";
import SideBar from "../scenes/global/SideBar";

function AddNewEmployee() {
  const navigate = useNavigate();
  const { employees, setEmployees } = useContext(EmployeeContext);

  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    parent: "",
    city: "",
    subject: "",
    email: "",
    phone: "",
    expertise: "",
    education: "",
    about: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleNewEmployee = () => {
    const newEmployee = {
      id: `#${Date.now()}`,
      ...formData,
    };

    const updatedemployees = [...employees, newEmployee];
    setEmployees(updatedemployees);
    localStorage.setItem("employees", JSON.stringify(updatedemployees));

    navigate("/Teacher");
  };

  return (
    <>
      <SideBar />
      <div className="content" style={{ marginLeft: "280px", padding: "16px" }}>
        <Box
          paddingLeft="390px"
          paddingTop="30px"
          display="flex"
          flexDirection="column"
          alignItems="flex-start"
        >
          <Typography variant="h5" marginBottom="20px">
            Add New Teacher
          </Typography>

          <Box
            bgcolor="white"
            borderRadius="10px"
            width="70%"
            padding="20px"
            boxShadow="0 4px 8px rgba(0, 0, 0, 0.1)"
          >
            <Typography variant="h6" marginBottom="20px">
              Details
            </Typography>

            <TextField
              sx={{ width: "100%", marginBottom: "20px" }}
              label="Tên"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
            />

            <Box
              display="flex"
              justifyContent="space-between"
              marginBottom="20px"
            >
              <TextField
                sx={{ width: "48%" }}
                label="Ngày vào"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                margin="normal"
              />
              <TextField
                sx={{ width: "48%" }}
                label="Phòng ban"
                name="parent"
                value={formData.parent}
                onChange={handleChange}
                margin="normal"
              />
            </Box>

            <Box
              display="flex"
              justifyContent="space-between"
              marginBottom="20px"
            >
              <TextField
                sx={{ width: "48%" }}
                label="Quê quán"
                name="city"
                value={formData.city}
                onChange={handleChange}
                margin="normal"
              />
              <TextField
                sx={{ width: "48%" }}
                label="Vị trí"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                margin="normal"
              />
            </Box>

            <Box
              display="flex"
              justifyContent="space-between"
              marginBottom="20px"
            >
              <TextField
                sx={{ width: "48%" }}
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                margin="normal"
              />
              <TextField
                sx={{ width: "48%" }}
                label="Số điện thoại"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                margin="normal"
              />
            </Box>
            <Box
              display="flex"
              justifyContent="space-between"
              marginBottom="20px"
            >
              <TextField
                sx={{ width: "48%" }}
                label="Học vấn"
                name="education"
                value={formData.education}
                onChange={handleChange}
                margin="normal"
              />
              <TextField
                sx={{ width: "48%" }}
                label="Chuyên ngành"
                name="expertise"
                value={formData.expertise}
                onChange={handleChange}
                margin="normal"
              />
            </Box>
            <Box
              display="flex"
              justifyContent="space-between"
              marginBottom="20px"
            >
              <TextField
                sx={{ width: "100%" }}
                label="About"
                name="about"
                value={formData.about}
                onChange={handleChange}
                margin="normal"
              />
              
            </Box>
          </Box>

          <Button
            variant="contained"
            color="primary"
            style={{ backgroundColor: "#4D44B5", borderRadius: "40px" }}
            onClick={handleNewEmployee}
            sx={{ marginTop: "20px" }}
          >
            Submit
          </Button>
        </Box>
      </div>
    </>
  );
}

export default AddNewEmployee;
