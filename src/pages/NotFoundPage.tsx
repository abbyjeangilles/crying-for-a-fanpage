import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main className="not-found">
      <img src="/assets/link-logo.png" alt="" />
      <h1>Page not found</h1>
      <Link to="/">Return to Crying for a Fanpage</Link>
    </main>
  );
}
