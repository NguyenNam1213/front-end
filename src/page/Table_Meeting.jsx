import React, { useContext, useState } from "react";
import { Box, Typography, IconButton, InputBase, Button } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import CallIcon from "@mui/icons-material/Call";
import MailIcon from "@mui/icons-material/Mail";
import SearchIcon from "@mui/icons-material/Search";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate} from "react-router-dom";
import { MeetingContext } from "../MeetingContext";
import SideBar from "../scenes/global/SideBar";

function Table_Student() {
  const { meetings, setMeetings } = useContext(MeetingContext);
  const navigate = useNavigate();
  const [showDelete, setShowDelete] = useState(null);

  const columns = [
    {
      field: "room_name",
      headerName: "Tên phòng",
      flex: 0.5,
     
    },
    { field: "booker_name", headerName: "Tên người đăng kí", flex: 0.6 },
    { field: "booker_email", flex: 0.6, headerName: "Email" },
    { field: "department", flex: 0.5, headerName: "Phòng ban" },
    { field: "start_time", flex: 0.5, headerName: "Giờ bắt đầu" },
    { field: "end_time", flex: 0.5, headerName: "Giờ kết thúc" },
    {
      field: "Liên lạc",
      headerName: "Contact",
      renderCell: () => (
        <Box display="flex">
          <IconButton>
            <CallIcon />
          </IconButton>
          <IconButton>
            <MailIcon />
          </IconButton>
        </Box>
      ),
    },
    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => (
        <Box display="flex">
          <IconButton onClick={() => setShowDelete(params.row._id)}>
            <MoreHorizIcon />
          </IconButton>
          {showDelete === params.row._id && (
            <IconButton
              color="error"
              onClick={() => handleDelete(params.row._id)}
            >
              <DeleteIcon />
            </IconButton>
          )}
        </Box>
      ),
    },
  ];

 

  const handleDelete = (id) => {
    setMeetings(meetings.filter((meeting) => meeting._id !== id));
    setShowDelete(null);
  };

  return (
    <>
      <SideBar />
      <Box paddingLeft="320px">
        <Typography variant="h4">Lịch họp</Typography>
        <Box display="flex" justifyContent="space-around">
          <Box
            display="flex"
            bgcolor="white"
            borderRadius="40px"
            width="20%"
            marginTop="20px"
            position="relative"
            right="480px"
          >
            <IconButton>
              <SearchIcon />
            </IconButton>
            <InputBase placeholder="Search" />
          </Box>
        </Box>
        <Box m="40px 0 0 0" width="80%">
          <DataGrid
            rows={meetings}
            columns={columns}
            getRowId={(row) => row.id}
            pageSizeOptions={[5]}
            checkboxSelection
            disableRowSelectionOnClick
          />
        </Box>
      </Box>
    </>
  );
}

export default Table_Student;
