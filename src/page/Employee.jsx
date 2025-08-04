import React, { useContext, useState, useEffect } from "react";
import { Box, Button } from "@mui/material";
import { EmployeeContext } from "../EmployeeContext.js";
import "../css/Employee.css";
import SideBar from "../scenes/global/SideBar.jsx";
import EmployeeDetail from "../components/EmployeeDetail.jsx";
import { useNavigate } from "react-router-dom";

const Employee = () => {
  const { employees, setEmployees } = useContext(EmployeeContext);
  const [isShowDetail, setIsShowDetail] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState(null);
  const navigate = useNavigate();

  // Tải dữ liệu từ localStorage khi component được render
  useEffect(() => {
    const storedEmployees = localStorage.getItem("employees");
    if (storedEmployees) {
      setEmployees(JSON.parse(storedEmployees));
    }
  }, [setEmployees]);

  const handleAddNewEmployee = () => {
    navigate("/AddNewEmployee");
  };

  const onClickEmployee = (employee) => {
    setCurrentEmployee(employee);
    setIsShowDetail(true); // Hiển thị chi tiết
  };

  const closeDetail = () => {
    setIsShowDetail(false); // Đóng chi tiết
    setCurrentEmployee(null);
  };

  useEffect(() => {
    const employeeList = localStorage.getItem("employees");
    if (employeeList && employeeList !== "undefined") {
      setEmployees(JSON.parse(employeeList));
    }
  }, []);

  return (
    <>
      <SideBar />
      <div
        className="employee"
        style={{ marginLeft: "280px", padding: "16px" }}
      >
        <Box className="employee-header">
          <h1
            style={{
              fontWeight: "700",
              fontSize: "36px",
              lineHeight: "54px",
              color: "#303972",
            }}
          >
            Nhân viên
          </h1>
          <Button
            variant="contained"
            color="primary"
            onClick={handleAddNewEmployee}
            style={{
              marginLeft: "20px",
              backgroundColor: "#4D44B5",
              color: "#fff",
              borderRadius: "40px",
            }}
          >
            Thêm nhân viên
          </Button>
        </Box>
        <div className="employee-list">
          {employees.map((employee, index) => (
            <div
              onClick={() => onClickEmployee(employee)}
              key={index}
              className="employee-card"
            >
              <div className="employee-avatar1"></div>
              <div className="employee-info1">
                <h3>{employee.name}</h3>
                {employee.position && <p>Chức vụ: {employee.position}</p>}
                <p>Email: {employee.email}</p>
                <p>Điện thoại: {employee.phone}</p>
              </div>
              <div className="employee-actions">
                <button className="phone-icon">📞</button>
                <button className="mail-icon">✉️</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {isShowDetail && (
        <EmployeeDetail employee={currentEmployee} closeDetail={closeDetail} />
      )}
    </>
  );
};

export default Employee;
