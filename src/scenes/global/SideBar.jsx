import React from 'react';
import './Side.css';
import { SideData } from './SideData.js';

function SideBar() {
  return (
    <div className='Sidebar'>
      <div className="logo">
        <div className="logo-icon">A</div>
        <div className="logo-text">Akademi</div>
      </div>
      <ul className='SideBarList'>
        {SideData.map((val, key) => {
          return (
            <li 
              key={key} 
              className='row'
              id={window.location.pathname === val.link ? "active" : ""}
              onClick={() => {window.location.pathname = val.link}}
            >
              <div id='icon'>{val.icon}</div>
              <div id='title'>{val.title}</div>
            </li>
          )
        })}
      </ul>
      <div className="footer">
        <p>Akademi - School Admission Dashboard        Made with ❤️ by Peterdraw</p>
      </div>
    </div>
  )
}

export default SideBar;
