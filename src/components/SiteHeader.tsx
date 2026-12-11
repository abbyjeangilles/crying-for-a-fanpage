import { Link } from "react-router";
import { publicAsset } from "../publicAsset";

const navItems = [
  {
    to: "/artist",
    image: publicAsset("assets/nav-about.png"),
    label: "About Artist",
    alt: "Artist beside a giant Crybaby figure",
    page: "artist",
  },
  {
    to: "/collectibles",
    image: publicAsset("assets/nav-series.png"),
    label: "Series Collectibles",
    alt: "Crybaby collectible in a furry bear costume",
    page: "collectibles",
  },
  {
    to: "/favorites",
    image: publicAsset("assets/nav-favorites.png"),
    label: "Featured Favorites",
    alt: "Blue Crybaby plush collectible",
    page: "favorites",
  },
] as const;

type SiteHeaderProps = {
  active?: "artist" | "collectibles" | "favorites";
};

export default function SiteHeader({ active }: SiteHeaderProps) {
  return (
    <header className="inner-header">
      <Link className="inner-brand" to="/" aria-label="Crying for a Fanpage home">
        <img src={publicAsset("assets/link-logo.png")} alt="" />
        <span>
          Crying For
          <br />a Fanpage
        </span>
      </Link>

      <nav aria-label="Primary navigation">
        <ul className="inner-nav-list">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                className={`inner-nav-item ${active === item.page ? "is-active" : ""}`}
                to={item.to}
                aria-current={active === item.page ? "page" : undefined}
              >
                <span className="inner-nav-image">
                  <img src={item.image} alt={item.alt} />
                </span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
