import React from "react";
import "./ChannelCard.css"

export default function ChannelCard() {
    return (
        <div className="channel-card">

            <img className="pfp" alt="" src="/303a2b27419acbf7ee7091c962d40b3e59c7ccf5.png"/>

            <div className="channel-text">
                <h3>Food &amp; Drink</h3>
                <p className="publish-info">Published on 14 Jun 2019</p>
                <p className="channel-desc">
                    A successful marketing plan relies heavily on the pulling-power of advertising copy. Writing
                    result-oriented ad copy is difficult, as it must appeal to, entice, and convince consumers to take
                    action. There is no magic formula to write perfect ad copy; it is based on a number of factors,
                    including ad placement, demographic, even the consumer’s mood when they see your ad.
                </p>
                <button className="show-more">Show more</button>
            </div>
            <button className="subscribe-btn">Subscribe 2.3m</button>
        </div>
    )
}