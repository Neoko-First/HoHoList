/* global React, AppBar, Footer, Button, Card, Badge, Avatar, Icon, RevealGift, ProductThumb, AdSlot, Confetti, TreeMini */
const { useState: useStateDraw, useEffect: useEffectDraw } = React;

function GiftCard({ g }) {
  const badge = g.badge === "coup"
    ? <Badge variant="primary" style={{ position: "absolute", top: 10, right: 10 }}>Coup de cœur 🎁</Badge>
    : g.badge === "tendance"
    ? <Badge variant="accent" style={{ position: "absolute", top: 10, right: 10 }}>Tendance ✨</Badge>
    : null;
  return (
    <Card pad={false} style={{ borderRadius: "1.2rem", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ position: "relative" }}>
        <ProductThumb kind={g.kind} />
        {badge}
      </div>
      <div style={{ padding: "0.9rem 1rem 1rem", display: "flex", flexDirection: "column", gap: "0.55rem", flex: 1 }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.98rem", lineHeight: 1.25 }}>{g.name}</span>
        <span className="muted" style={{ fontSize: "0.78rem", marginTop: "-0.3rem" }}>{g.merchant}</span>
        <div className="row" style={{ justifyContent: "space-between", marginTop: "auto" }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.15rem", color: "var(--primary)" }}>{g.price}</span>
          <a className="btn btn-secondary btn-sm" href="#" data-affiliate="true" rel="sponsored noopener"
            onClick={(e) => e.preventDefault()}>
            Voir <Icon name="arrowRight" size={15} />
          </a>
        </div>
      </div>
    </Card>
  );
}

function DrawPage({ go }) {
  const D = window.HOHO_DATA;
  const [opened, setOpened] = useStateDraw(false);
  const [shown, setShown] = useStateDraw(false);
  const [confetti, setConfetti] = useStateDraw(false);

  function open() {
    if (opened) return;
    setOpened(true);
    setConfetti(true);
    // resting state is visible — transition just adds delight on top
    setTimeout(() => setShown(true), 60);
    setTimeout(() => setConfetti(false), 5500);
  }

  // enter style: final declared state is visible, so content shows even if the
  // transition never gets a frame to animate.
  const enter = (delay = 0, lift = 16, scale = 1) => ({
    opacity: shown ? 1 : 0,
    transform: shown ? "none" : `translateY(${lift}px) scale(${scale})`,
    transition: `opacity 0.5s ${delay}ms cubic-bezier(0.2,0.8,0.2,1), transform 0.55s ${delay}ms cubic-bezier(0.2,0.8,0.2,1)`,
  });

  return (
    <div>
      <AppBar go={go} current="draw" />
      <Confetti run={confetti} count={90} />

      {/* Reveal hero */}
      <section style={{ padding: "2.5rem 0 1rem", position: "relative" }}>
        <div className="container center">
          <Button variant="ghost" size="sm" icon="arrowLeft" onClick={() => go("create")} style={{ marginBottom: "0.5rem" }}>Retour</Button>
          {!opened ? (
            <div className="stack" style={{ alignItems: "center", gap: "0.4rem" }}>
              <Badge variant="soft-red" icon="lock" style={{ marginBottom: "0.6rem" }}>Tirage privé · Noël chez les Martin</Badge>
              <h1 style={{ fontSize: "clamp(1.9rem, 4.5vw, 2.8rem)" }}>C'est l'heure de découvrir<br />à qui tu offres&nbsp;!</h1>
              <p className="muted" style={{ maxWidth: "34ch", marginTop: "0.3rem" }}>Touche le cadeau pour révéler ton binôme secret. Chut, personne d'autre ne le verra&nbsp;🤫</p>
              <button onClick={open} aria-label="Ouvrir le cadeau"
                className="float" style={{ border: "none", background: "transparent", cursor: "pointer", marginTop: "1rem", padding: 0 }}>
                <RevealGift open={false} size={230} />
              </button>
              <Button variant="primary" size="lg" icon="gift" onClick={open} style={{ marginTop: "0.5rem" }}>Déballer mon cadeau</Button>
            </div>
          ) : (
            <div className="stack" style={{ alignItems: "center", gap: "0.3rem" }}>
              <div style={{ height: 150, marginTop: "0.6rem", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                <RevealGift open={true} size={180} />
              </div>
              <span className="eyebrow" style={{ color: "var(--secondary)", ...enter(150, 10) }}>Tu offres à…</span>
              <div className="card" style={{
                borderRadius: "1.6rem",
                padding: "1.6rem 2.4rem", marginTop: "0.6rem", display: "inline-flex",
                flexDirection: "column", alignItems: "center", gap: "0.8rem",
                background: "var(--primary-soft)", borderColor: "var(--primary)",
                ...enter(250, 0, 0.7),
              }}>
                <Avatar name={D.DRAW_TARGET.name} size={84} />
                <h1 style={{ fontSize: "clamp(2rem, 6vw, 3rem)", color: "var(--primary)" }}>{D.DRAW_TARGET.name}</h1>
                <p className="muted center" style={{ maxWidth: "30ch", margin: 0 }}>💡 {D.DRAW_TARGET.hint}</p>
              </div>
              <div className="row" style={{ gap: "0.7rem", marginTop: "1.2rem", flexWrap: "wrap", justifyContent: "center", ...enter(450, 12) }}>
                <span className="badge badge-accent" style={{ fontSize: "0.95rem", padding: "0.5rem 1rem" }}>
                  <Icon name="euro" size={16} /> Budget : {D.GROUP_SEED.budget} € max
                </span>
                <span className="badge" style={{ fontSize: "0.95rem", padding: "0.5rem 1rem" }}>
                  <Icon name="clock" size={16} /> Avant le 20 déc.
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Gift ideas + ads — only after reveal */}
      {opened && (
        <section style={{ padding: "1.5rem 0 1rem", ...enter(650, 18) }}>
          <div className="container draw-layout">
            <div>
              <div className="row" style={{ justifyContent: "space-between", marginBottom: "1.2rem", flexWrap: "wrap", gap: "0.6rem" }}>
                <div>
                  <span className="eyebrow" style={{ color: "var(--primary)" }}>Idées cadeaux</span>
                  <h2 style={{ fontSize: "1.7rem" }}>Inspiré par sa wishlist 🎁</h2>
                </div>
                <Button variant="outline" size="sm" iconRight="arrowRight" onClick={() => go("wishlist")}>Voir sa liste de souhaits</Button>
              </div>
              <div className="gift-grid">
                {D.GIFT_IDEAS.map((g) => <GiftCard key={g.id} g={g} />)}
              </div>
              <p className="helper" style={{ marginTop: "0.9rem", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                <Icon name="link" size={14} /> Certains liens sont sponsorisés. HoHoList reste 100&nbsp;% gratuit grâce à eux.
              </p>
              <div className="center" style={{ marginTop: "1.6rem" }}>
                <Button variant="primary" icon="plus" onClick={() => go("wishlist")}>Ajouter mes propres idées</Button>
              </div>
            </div>

            {/* sidebar ad */}
            <aside className="draw-aside">
              <div style={{ position: "sticky", top: 88 }}>
                <AdSlot width={300} height={250} note="300×250 · encart" />
                <Card style={{ marginTop: "1.2rem", borderRadius: "1.3rem", background: "var(--secondary-soft)" }}>
                  <div className="row" style={{ gap: "0.6rem", marginBottom: "0.5rem" }}>
                    <TreeMini size={40} />
                    <h3 style={{ fontSize: "1.05rem" }}>Astuce cadeau</h3>
                  </div>
                  <p className="muted" style={{ margin: 0, fontSize: "0.9rem" }}>
                    Un cadeau personnel vaut mieux qu'un cadeau cher. Jette un œil à sa wishlist&nbsp;!
                  </p>
                </Card>
              </div>
            </aside>
          </div>
        </section>
      )}

      <Footer go={go} />
    </div>
  );
}

Object.assign(window, { DrawPage });
