/* global React, ReactDOM, LandingPage, CreatePage, DrawPage, WishlistPage */
const { useState: useStateApp, useEffect: useEffectApp } = React;

const PAGES = [
  { id: "landing", label: "Accueil" },
  { id: "create", label: "Créer" },
  { id: "draw", label: "Tirage" },
  { id: "wishlist", label: "Wishlist" },
];

function ProtoNav({ current, go }) {
  return (
    <nav className="proto-nav" aria-label="Navigation du prototype">
      {PAGES.map((p) => (
        <button key={p.id} className={current === p.id ? "active" : ""} onClick={() => go(p.id)}>
          {p.label}
        </button>
      ))}
    </nav>
  );
}

function App() {
  const [page, setPage] = useStateApp(() => (location.hash || "#landing").slice(1));

  function go(id) {
    setPage(id);
    history.replaceState(null, "", "#" + id);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  useEffectApp(() => {
    const onHash = () => setPage((location.hash || "#landing").slice(1));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const Page = {
    landing: LandingPage,
    create: CreatePage,
    draw: DrawPage,
    wishlist: WishlistPage,
  }[page] || LandingPage;

  return (
    <React.Fragment>
      <Page go={go} key={page} />
      <ProtoNav current={page} go={go} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
