import "./BottomNav.css"

export default function BottomNav() {
    return (<nav className="bottom-nav">

        <ul>
            <li>
                <span className="material-symbols-rounded">home</span>
                <span>Home</span>
            </li>

            <li>
                <span className="material-symbols-rounded">local_fire_department</span>
                <span>Trending</span>
            </li>

            <li>
                <span className="material-symbols-rounded">subscriptions</span>
                <span>Subscriptions</span>
            </li>

            <li>
                <span className="material-symbols-rounded">folder</span>
                <span>Library</span>
            </li>
        </ul>
    </nav>)
}