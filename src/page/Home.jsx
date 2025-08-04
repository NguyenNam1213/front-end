import React, { useContext } from 'react';
import { Box, Typography, IconButton, Avatar, Button } from '@mui/material';
import Person4Icon from '@mui/icons-material/Person4';
import EventIcon from '@mui/icons-material/Event';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import SideBar from '../scenes/global/SideBar';
import BumpChart from '../component/BumpChart'; 
import FaceRetouchingNaturalIcon from "@mui/icons-material/FaceRetouchingNatural";
// import BarChart from '../component/BarChart';  
import { MeetingContext } from '../MeetingContext';  
import Topbar from '../scenes/global/TopBar';
import  BarChart from '../component/BartChart'
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";

function Dashboard() {
  const { meetings } = useContext(MeetingContext);

  return (
    <div>
      <Topbar></Topbar>
      <SideBar />
      <Box marginLeft="280px" padding="100px 300px 0 160px">
        {/* Header Stats */}
        <Box display="flex" gap="20px" justifyContent="space-between">
          <Box
            bgcolor="white"
            borderRadius="20px"
            width="20%"
            height="132px"
            display="flex"
            alignItems="center"
            p="16px"
          >
            <Person4Icon
              sx={{ width: "50px", height: "50px", color: "#303972" }}
            />
            <Box ml="16px">
              <Typography color="#A098AE">Nhân viên</Typography>
              <Typography variant="h5" color="#303972">
                336
              </Typography>
            </Box>
          </Box>
          <Box
            bgcolor="white"
            borderRadius="20px"
            width="20%"
            height="132px"
            display="flex"
            alignItems="center"
            p="16px"
          >
            <Person4Icon
              sx={{ width: "50px", height: "50px", color: "#FF6347" }}
            />
            <Box ml="16px">
              <Typography color="#A098AE">Quản lí</Typography>
              <Typography variant="h5" color="#303972">
                36
              </Typography>
            </Box>
          </Box>
          <Box
            bgcolor="white"
            borderRadius="20px"
            width="20%"
            height="132px"
            display="flex"
            alignItems="center"
            p="16px"
          >
            <EventIcon
              sx={{ width: "50px", height: "50px", color: "#FFA500" }}
            />
            <Box ml="16px">
              <Typography color="#A098AE">Sự kiện</Typography>
              <Typography variant="h5" color="#303972">
                10
              </Typography>
            </Box>
          </Box>
          <Box
            bgcolor="white"
            borderRadius="20px"
            width="20%"
            height="132px"
            display="flex"
            alignItems="center"
            p="16px"
          >
            <FaceRetouchingNaturalIcon
              sx={{ width: "50px", height: "50px", color: "#FFD700" }}
            />
            <Box ml="16px">
              <Typography color="#A098AE">Khách hàng</Typography>
              <Typography variant="h5" color="#303972">
                32k
              </Typography>
            </Box>
          </Box>
        </Box>

        {/*Performance Graph */}
        <Box bgcolor="white" borderRadius="20px" mt="30px" p="16px">
          <Typography variant="h6" color="#303972">
            Năng suất
          </Typography>
          <Box height="50vh" width="100%" bgcolor="white" borderRadius="30px">
            <BumpChart></BumpChart>
          </Box>
        </Box>

        {/*Calendar and Finance */}
        <Box display="flex" gap="20px" mt="30px">
          <Box bgcolor="white" borderRadius="20px" width="60%" p="16px">
            <Typography variant="h6" color="#303972">
              Lịch
            </Typography>
            <Box
              sx={{
                "& .fc-toolbar-title": {
                  fontSize: "17px",
                },
                "& .fc-button": {
                  fontSize: "12px",
                  padding: "5px 10px",
                },
                "& .fc-toolbar.fc-header-toolbar": {
                  padding: "5px 0",
                },
              }}
            >
              <FullCalendar
                height="30vh"
                plugins={[
                  dayGridPlugin,
                  timeGridPlugin,
                  interactionPlugin,
                  listPlugin,
                ]}
                initialView="dayGridMonth"
                editable={true}
                selectable={true}
                selectMirror={true}
                dayMaxEvents={true}
              />
            </Box>
          </Box>
          <Box bgcolor="white" borderRadius="20px" width="54%" p="16px">
            <Typography variant="h6" color="#303972">
              Tài chính
            </Typography>
            <Box height="32vh" marginTop="10px">
              <BarChart></BarChart>
            </Box>
          </Box>
        </Box>
      </Box>
    </div>
  );
}

export default Dashboard;
