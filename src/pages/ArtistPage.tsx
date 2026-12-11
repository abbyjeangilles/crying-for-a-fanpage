import SiteHeader from "../components/SiteHeader";
import { publicAsset } from "../publicAsset";

export default function ArtistPage() {
  return (
    <div
      className="inner-page artist-page"
      style={{ backgroundImage: `url("${publicAsset("assets/pages/86da21232d6d38a4.png")}")` }}
    >
      <SiteHeader active="artist" />

      <main className="artist-main">
        <h1 className="inner-page-title">
          <span className="desktop-title">About the Artist</span>
          <span className="mobile-title">About The Artist</span>
        </h1>

        <article className="artist-article">
          <h2>Molly Yllom</h2>
          <img
            className="artist-photo"
            src={publicAsset("assets/pages/225c12e52d01357d.png")}
            alt="Artist Molly Yllom seated in her studio in front of a large Crybaby painting"
          />
          <p>
            Molly Yllom is a Thai artist and creator of Pop Marts blind box collectibles named
            “CryBaby”. These cute art figures have their signature large tears and pouty faces. You
            either love them or find them ugly but, that’s what gives them charm while feeling
            unique! Molly is known to be the first Thai artist to collaborate with POP MART. POP
            MART is a Chinese toy company that is known for producing blind box collectibles. Blind
            boxes are a series of collectibles where you don’t know what type of item you’ll get
            until you open the box.
          </p>

          <section className="artist-concept" aria-labelledby="concept-title">
            <h3 id="concept-title">Concept</h3>
            <p>
              The origin of these fuggly babies starts in 2017 when Molly’s dog Somchun passed away.
              She had a deep connection with her dog making it more devastating. When CRYBABY was
              first made, she had no intentions of her figures looking like babies. For Molly, it’s
              a personification of emotion.
            </p>
            <p>
              The message she wants to represent is reassurance, empathy and, self-expression. She
              grew up with what sounded like an emotionally unavailable mother. This caused Molly to
              suppress her crying growing-up because of her mother telling her to stop crying. When
              Somchun passed, she took inspiration from her dog and made dog-like hair on the
              CRYBABY even though it’s just a bob haircut. The slogan for CRYBABY is “Everybody
              cries sometimes”.
            </p>
          </section>

          <p>Below is an interview with POP MART.</p>
          <div className="interview-card">
            <iframe
              src="https://www.youtube.com/embed/nDHmvbSmebY"
              title="CRYBABY Artist Molly: It’s ok to cry"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </article>
      </main>
    </div>
  );
}
