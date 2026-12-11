import SiteHeader from "../components/SiteHeader";
import { publicAsset } from "../publicAsset";

const favorites = [
  {
    title: "“Baby Blonde”",
    notes: ["Sun burned simple but, tiny detail", "funny because it reminds me a Trump"],
    image: publicAsset("assets/pages/f82967a56eceb62c.png"),
    alt: "Baby Blonde Crybaby collectible",
  },
  {
    title: "“Love Is Love”",
    notes: ["Lgbt supportive", "Simple but effective", "rainbow colored"],
    image: publicAsset("assets/pages/691c1b659450002e.png"),
    alt: "Rainbow-colored Love Is Love Crybaby collectible",
  },
  {
    title: "“The Robber”",
    notes: [
      "Arm gesture",
      "added chain accessory",
      "pouty face",
      "pink cheeks",
      "cartoony visual of a jail-mate (black and white stripes)",
    ],
    image: publicAsset("assets/pages/0880f352e917d818.png"),
    alt: "The Robber Crybaby collectible in black and white stripes",
  },
  {
    title: "“Share Bear”",
    notes: ["Added tear towards the bottom of cheek (new to see on CRYBABY)", "chill/tired eyes"],
    image: publicAsset("assets/pages/776f53a15afb62db.png"),
    alt: "Purple Share Bear Crybaby collectible",
  },
  {
    title: "“Heart Broken”",
    notes: ["interesting concept", "art figure is contained"],
    image: publicAsset("assets/pages/01862b2d07d72bd0.png"),
    alt: "Heart Broken Crybaby collectible inside a heart",
  },
  {
    title: "“Sweet Baby”",
    notes: [
      "2 figures in 1 which I didn’t know at first",
      "looks like cute chocolate",
      "comes with a mini crying chocolate heart",
    ],
    image: publicAsset("assets/pages/352ad6c75e756b82.png"),
    alt: "Sweet Baby chocolate-themed Crybaby collectibles",
  },
  {
    title: "“Jar Of Hearts”",
    notes: ["comes with lots of mini hearts and you can add more per figure"],
    image: publicAsset("assets/pages/2462b279b5fb22c9.png"),
    alt: "Jar Of Hearts Crybaby collectible",
  },
  {
    title: "“Be Mine”",
    notes: [
      "functional",
      "the very bottom of the bear has a spot for a ring",
      "cute/thoughtful concept for a collectible",
    ],
    image: publicAsset("assets/pages/94c3486488868cef.png"),
    alt: "Be Mine bear-shaped Crybaby ring holder",
  },
] as const;

export default function FavoritesPage() {
  return (
    <div
      className="inner-page favorites-page"
      style={{ backgroundImage: `url("${publicAsset("assets/pages/ced91b61ac175821.png")}")` }}
    >
      <SiteHeader active="favorites" />

      <main className="favorites-main">
        <header className="favorites-heading">
          <h1 className="inner-page-title">Featured Favorites</h1>
          <p>Here is some of my favorite art figures from different series’s and why!</p>
        </header>

        <div className="favorites-list">
          {favorites.map((favorite) => (
            <article className="favorite-entry" key={favorite.title}>
              <div className="favorite-copy">
                <h2>{favorite.title}</h2>
                <ul>
                  {favorite.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
              <img src={favorite.image} alt={favorite.alt} />
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
