export default function Navbar() {
  return (
    <div className="navbar">

      <div className="search-wrapper">
        <input
          className="search-box"
          placeholder="Find influencers to collaborate with"
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="nav-right">

        <button className="nav-upgrade">
          Upgrade
        </button>

        <button className="nav-campaign">
          + Create Campaign
        </button>

        <div className="avatar"></div>

        <div className="menu-icon">
          ☰
        </div>

      </div>

    </div>
  );
}