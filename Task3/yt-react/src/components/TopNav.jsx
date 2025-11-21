import React from "react";
import"./TopNav.css"
export default function TopNav() {
    return (
        <nav className="top-nav">
            <div className="menu-logo">
                <span className="material-symbols-rounded">menu</span>

                <img alt="Youtube logo" className="logo" src="/yt.svg"/>
            </div>

            <div className="search-bar">
                <label htmlFor="search-bar"></label>
                <input id="search-bar" placeholder="Search" type="text"/>

                <span className="material-symbols-rounded">search</span>

            </div>
            <div className="video-apps-nots-icon">

                <span className="material-symbols-rounded">video_camera_back</span>

                <span className="material-symbols-rounded">apps</span>

                <span className="notification-wrapper">
      <span className="material-symbols-rounded">notifications</span>
      <span className="notification-icon">3</span>
    </span>

                <img alt="Nerd in glasses icon"
                     height="256" src="/878b4c98e740db766301dd653ad3feddcd4f1fa7.png" width="256"/>
            </div>
        </nav>
    );
}