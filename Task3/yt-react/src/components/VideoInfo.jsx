import React from "react";
import "./VideoInfo.css"
import ChannelCard from "./ChannelCard.jsx";

export default function VideoInfo() {
    return (
        <section className="video-info">
            <h1 className="video-title">Dude You Re Getting A Telescope</h1>
            <div className="buttons">
            <p className="video-views">123k views</p>

            <div className="video-actions">
                <button className="pill-btn">
                    👍 123k
                </button>
                <button className="pill-btn">
                    👎 435k
                </button>
                <button className="pill-btn">Share</button>
                <button className="pill-btn">•••</button>
            </div>
            </div>
            <ChannelCard />
        </section>
    );
}