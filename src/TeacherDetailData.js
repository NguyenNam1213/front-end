import { createContext, useState } from 'react';

export const TeacherDetailData = createContext();

export const TeacherDetailProvider = ({ children }) => {
    const [teachers, setTeachers] = useState([
    {
      id: '1',
      name: 'Maria Historia',
      subject: 'History Teacher',
      email: 'Historia@mail.com',
      phone: '+12 345 6789 0',
      about: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      education: 'History Major, University Akademi Historia',
      expertise: 'World History, Philosophy, Prehistoric, Culture, Ancient',
    },
    {
      id: '2',
      name: 'John Doe',
      subject: 'Math Teacher',
      email: 'john.doe@mail.com',
      phone: '+12 345 6789 1',
      about: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      education: 'Math Major, University of Mathematics',
      expertise: 'Algebra, Calculus, Geometry, Trigonometry',
    },
    // Thêm các giáo viên khác ở đây
  ]);

  // Cung cấp context với các giá trị cần thiết
  return (
    <TeacherDetailData.Provider value={{ teachers, setTeachers }}>
        {children}
    </TeacherDetailData.Provider>
);
};
