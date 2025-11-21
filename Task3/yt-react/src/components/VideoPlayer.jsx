import React from "react";
import "./VideoPlayer.css";

export default function VideoPlayer() {
    return (
            <div className="player-surface">

                <div className="video">
                    <img src="/232d52cdb78a993773226c60604d508c4f7775f9.png" alt=""/>
                </div>

                <div className="player-controls">
                    <div>
                    <span className="time">1:34</span>
                    <div className="progress-bar">
                        <div className="progress-fill"/>
                    </div>
                    <span className="time">19:00</span>
                </div>
                    <div className="controls">
                        <span className="material-symbols-rounded">pause</span>
                        <span className="material-symbols-rounded">skip_next</span>
                        <span className="material-symbols-rounded">volume_up</span>
                        <div className="volume-bar">
                            <div className="volume-fill"/>
                        </div>
                        <span className="material-symbols-rounded">closed_caption</span>
                        <span className="material-symbols-rounded">settings</span>
                        <span className="material-symbols-rounded">panorama_horizontal</span>
                        <span className="material-symbols-rounded">fullscreen</span>
                    </div>
                </div>

            </div>
    );
}
