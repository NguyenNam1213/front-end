import React from 'react'
import './Side.css'
import { SideData } from './SideData.js'
import { Link } from 'react-router-dom'
function SideBar() {
  return (
    <div className='Sidebar'>
      <ul className='SideBarList'>
        {SideData.map((val, key) =>{
          return(
            <Link to={val.link} key = {key} className='row'>
              <div id = 'icon'>{val.icon}</div>
              <div id = 'title'>{val.title}</div>
            </Link>

          ) 
          
        })}
      </ul>
    </div>
  )
}

export default SideBar