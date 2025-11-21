import React from "react";
import NextVideoCard from "./NextVideoCard.jsx";
import "./NextSidebar.css"


export default function NextSidebar() {
    return (
        <aside className="next-sidebar">
            <div className="next-header">
                <h2>Next</h2>
                <div className="autoplay">
                    <span>AUTOPLAY</span>
                    <div className="toggle">
                        <div className="toggle-knob" />
                    </div>
                </div>
            </div>

            <NextVideoCard title="Baby Monitor Technology" src={"/1b4ee8dc89ffe7754bf05c036c0012ad1e127ab9.png"} />
            <NextVideoCard title="A Good Autoresponder" src={"eb2fd0ec1c40f673fb956c7013f64192bed723ad.png"} />
            <NextVideoCard title="Selecting The Right Hotel" src={"307d19f350a37a6bce5c47cf299177517df3bf2d.png"} />
            <NextVideoCard title="Asteroids" src={"2f59e8821cc6e0b8e432980436f6b9ffd9f43edc.png"} />
        </aside>
    );
}
