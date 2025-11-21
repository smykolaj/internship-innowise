import React from "react";
import "./NextVideoCard.css"

export default function NextVideoCard({ title, src} ) {
    return (
        <article className="video-card ">
            <div className="video-thumb ">
                <img alt="" src={src}/>
            </div>
            <h3 className="video-title">{title}</h3>
                <p className="video-meta">240k views · 4 months ago <span className="author">Food & Drink</span></p>
        </article>
);}