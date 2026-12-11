import { Link } from "react-router";
import { publicAsset } from "../publicAsset";

const assets = {
  logo: publicAsset("assets/link-logo.png"),
  about: publicAsset("assets/nav-about.png"),
  series: publicAsset("assets/nav-series.png"),
  favorites: publicAsset("assets/nav-favorites.png"),
  drop: publicAsset("assets/4faf4bedfde434bc.png"),
  closeup: publicAsset("assets/38c77620b0f1ee30.png"),
  cats: publicAsset("assets/0b64096f55ad50ed.png"),
  red: publicAsset("assets/92d7df0314bb83aa.png"),
  orange: publicAsset("assets/96eafb8fdd2924dd.png"),
  parade: publicAsset("assets/364a293c9f5ce42d.png"),
};

const navItems = [
  {
    to: "/artist",
    image: assets.about,
    label: "About Artist",
    alt: "Artist beside a giant Crybaby figure",
  },
  {
    to: "/collectibles",
    image: assets.series,
    label: "Series Collectibles",
    alt: "Crybaby collectible in a furry bear costume",
  },
  {
    to: "/favorites",
    image: assets.favorites,
    label: "Featured Favorites",
    alt: "Blue Crybaby plush collectible",
  },
];

const drops = [
  ["drop-1", "6%", "12%", "clamp(52px, 9vw, 142px)"],
  ["drop-2", "84%", "10%", "clamp(100px, 18vw, 288px)"],
  ["drop-3", "5%", "33%", "clamp(46px, 8vw, 125px)"],
  ["drop-4", "85%", "35%", "clamp(60px, 11vw, 168px)"],
  ["drop-5", "5%", "54%", "clamp(32px, 5.5vw, 83px)"],
  ["drop-6", "84%", "54%", "clamp(94px, 17vw, 269px)"],
  ["drop-7", "6%", "74%", "clamp(46px, 8vw, 125px)"],
  ["drop-8", "86%", "68%", "clamp(32px, 6vw, 92px)"],
  ["drop-9", "87%", "80%", "clamp(32px, 6vw, 92px)"],
  ["drop-10", "87%", "90%", "clamp(32px, 6vw, 92px)"],
] as const;

export default function HomePage() {
  return (
    <div className="site-shell">
      <div
        className="sky"
        aria-hidden="true"
        style={{ backgroundImage: `url("${publicAsset("assets/a1ad48507b37f83d.png")}")` }}
      />

      <header className="site-header">
        <Link className="brand" to="/" aria-label="Crying for a Fanpage home">
          <img src={assets.logo} alt="" />
          <span>
            Crying For
            <br />a Fanpage
          </span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link className="nav-item" to={item.to}>
                  <span className="nav-image">
                    <img src={item.image} alt={item.alt} />
                  </span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className="intro" aria-labelledby="welcome-title">
          <h1 id="welcome-title">Welcome Crybabies!</h1>
          <p>This is my fanpage created for the CRYBABY fan base!</p>
        </section>

        <section className="gallery" aria-label="Crybaby collection highlights">
          <figure className="strip strip-one">
            <img src={assets.closeup} alt="Crybaby plush characters in a playful close-up" />
          </figure>
          <figure className="strip strip-two">
            <picture>
              <source media="(max-width: 700px)" srcSet={assets.parade} />
              <img src={assets.cats} alt="Crybaby cat collectibles arranged on a yellow rail" />
            </picture>
          </figure>
          <figure className="strip strip-three">
            <img src={assets.red} alt="Two red Crybaby figures posed together" />
          </figure>
          <figure className="strip strip-four">
            <img
              src={assets.orange}
              alt="Orange-costumed Crybaby figure holding a tiny coconut companion"
            />
          </figure>
          <figure className="strip strip-five">
            <img src={assets.parade} alt="A colorful parade of Crybaby collectible figures" />
          </figure>
        </section>

        <div className="drops" aria-hidden="true">
          {drops.map(([className, left, top, width]) => (
            <img
              key={className}
              className={`drop ${className}`}
              src={assets.drop}
              alt=""
              style={{ left, top, width }}
            />
          ))}
        </div>
      </main>

      <footer>
        <p>Fair use of all images and video are claimed by Pop Mart.</p>
      </footer>
    </div>
  );
}
