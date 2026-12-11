import SiteHeader from "../components/SiteHeader";
import { publicAsset } from "../publicAsset";

const series = [
  {
    title: "CRYBABY X Care Bears",
    description:
      "Most recent series collaboration with iconic care bear characters like lucky bear, grumpy bear and, cheer bear. This collab has not only pendant keychains but other products in the series like mini lights and bracelet blind boxes.",
    images: [
      [
        publicAsset("assets/pages/bf0fd94ee27a9215.png"),
        "Crybaby and Care Bears character keychains",
      ],
      [
        publicAsset("assets/pages/fe320bc28ece1e8a.png"),
        "More Crybaby and Care Bears collectible keychains",
      ],
    ],
  },
  {
    title: "CRYBABY: Cry me an ocean",
    description:
      "A sea creature theme of art figures plus they come with a little crying buddy. They are based on sea creatures and things relative to beaches for what people can commonly think of.",
    images: [
      [
        publicAsset("assets/pages/a9e7542d93db7c62.png"),
        "Cry Me an Ocean collectible character guide",
      ],
    ],
  },
  {
    title: "CRYBABY: Crying again",
    description: "The first series of blind boxes to be released.",
    images: [
      [
        publicAsset("assets/pages/dd9694d1756b7ce1.png"),
        "Crying Again collectible character guide",
      ],
    ],
  },
  {
    title: "CRYBABY: Wild but cutie",
    description:
      "Cat series keychains. When you collect more than one, they can actually stack on top of each other with magnets inside them.",
    images: [
      [
        publicAsset("assets/pages/593d096c6aa2068f.png"),
        "Wild But Cutie collectible keychain guide",
      ],
    ],
  },
  {
    title: "CRYBABY: Sad club",
    description: "Another stackable series that each show a separate scene in their boxes.",
    images: [
      [
        publicAsset("assets/pages/d172ca44d9d4d810.png"),
        "Sad Club collectible scenes, first character set",
      ],
      [
        publicAsset("assets/pages/c1b16ebc95188389.png"),
        "Sad Club collectible scenes, second character set",
      ],
    ],
  },
] as const;

export default function CollectiblesPage() {
  return (
    <div
      className="inner-page collectibles-page"
      style={{ backgroundImage: `url("${publicAsset("assets/pages/e49bf96426e41844.png")}")` }}
    >
      <SiteHeader active="collectibles" />

      <main className="collectibles-main">
        <h1 className="inner-page-title">Series Collectibles</h1>
        <div className="series-list">
          {series.map((entry) => (
            <article className="series-entry" key={entry.title}>
              <h2>{entry.title}</h2>
              <p>{entry.description}</p>
              <div className={`series-images ${entry.images.length > 1 ? "is-pair" : ""}`}>
                {entry.images.map(([src, alt]) => (
                  <img key={src} src={src} alt={alt} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
