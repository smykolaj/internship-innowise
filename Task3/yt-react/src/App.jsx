// src/App.jsx
import React from 'react';
import TopNav from "./components/TopNav.jsx";
import VideoPlayer from "./components/VideoPlayer.jsx";
import VideoInfo from "./components/VideoInfo.jsx";
import NextSidebar from "./components/NextSidebar.jsx";
import "./App.css"
import BottomNav from "./components/BottomNav.jsx";

export default function App() {
    return (
        <div className="app">
            {/* Google icons font */}
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0"
            />

            <TopNav />

            <main className="layout">
                <section className="left-column">
                    <VideoPlayer />
                    <VideoInfo />
                </section>

                <NextSidebar />
            </main>
            <BottomNav />
        </div>
    );
}
