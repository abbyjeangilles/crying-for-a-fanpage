import { Link } from "react-router";
import { publicAsset } from "../publicAsset";

export default function NotFoundPage() {
  return (
    <main
      className="not-found"
      style={{ backgroundImage: `url("${publicAsset("assets/pages/86da21232d6d38a4.png")}")` }}
    >
      <img src={publicAsset("assets/link-logo.png")} alt="" />
      <h1>Page not found</h1>
      <Link to="/">Return to Crying for a Fanpage</Link>
    </main>
  );
}
