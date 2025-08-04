import React, { createContext, useState, useEffect } from 'react';
export const MeetingContext = createContext({
  meetings: null,
  setMeetings: (meetings) => {},
});
export const MeetingProvider = ({children}) =>{
    const [meetings, setMeetings] = useState([
      {
        id: 1,
        room_name: "Phòng A1",
        booker_name: "Nguyễn Văn A",
        booker_email: "nva@employee.com",
        department: "IT",
        start_time: "2023-11-20",
        end_time: "2023-11-20",
        status: "Approved",
      },
      {
        id: 2,
        room_name: "Phòng B2",
        booker_name: "Trần Thị B",
        booker_email: "ttb@employee.com",
        department: "Marketing",
        start_time: "2023-11-20",
        end_time: "2023-11-20",
        status: "Pending",
      },
      {
        id: 3,
        room_name: "Phòng C3",
        booker_name: "Lê Văn C",
        booker_email: "lvc@manager.com", 
        department: "HR",
        start_time: "2023-11-21",
        end_time: "2023-11-21",
        status: "Approved",
      },
      {
        id: 4,
        room_name: "Phòng D4",
        booker_name: "Phạm Thị D",
        booker_email: "ptd@employee.com",
        department: "Sales",
        start_time: "2023-11-22",
        end_time: "2023-11-22",
        status: "Cancelled",
      },
    ]);
    
    return (
        <MeetingContext.Provider value={{ meetings, setMeetings }}>
          {children}
        </MeetingContext.Provider>
      );
}