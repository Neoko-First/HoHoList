/* global React, Button, Card, Badge, AdSlot, Icon, Snowman, GiftStack, TreeMini, Bauble, SantaHat */

function Logo({ onClick }) {
  return (
    <div className="row" style={{ gap: "0.55rem", cursor: "pointer" }} onClick={onClick}>
      <span style={{ position: "relative", display: "inline-flex" }}>
        <SantaHat size={40} />
      </span>
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.45rem", letterSpacing: "-0.02em" }}>
        HoHo<span style={{ color: "var(--primary)" }}>List</span>
      </span>
    </div>
  );
}

function AppBar({ go, current }) {
  return (
    <header className="appbar">
      <div className="container row" style={{ justifyContent: "space-between", height: 68 }}>
        <Logo onClick={() => go("landing")} />
        <nav className="row landing-nav" style={{ gap: "0.4rem" }}>
          <Button variant="ghost" size="sm" onClick={() => go("landing")}>Comment ça marche</Button>
          <Button variant="ghost" size="sm" onClick={() => go("wishlist")}>Ma liste</Button>
          <Button variant="primary" size="sm" icon="gift" onClick={() => go("create")}>Créer un groupe</Button>
        </nav>
      </div>
    </header>
  );
}

function FloatingDeco() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      <div className="float-soft" style={{ position: "absolute", top: "8%", left: "4%" }}><Bauble size={44} color="var(--secondary)" /></div>
      <div className="float" style={{ position: "absolute", top: "22%", right: "7%", animationDelay: "0.6s" }}><Bauble size={56} color="var(--accent)" /></div>
      <div className="float-soft" style={{ position: "absolute", bottom: "14%", left: "8%", animationDelay: "1.1s" }}><TreeMini size={64} /></div>
    </div>
  );
}

function Hero({ go }) {
  return (
    <section style={{ position: "relative", padding: "3.5rem 0 2rem" }}>
      <FloatingDeco />
      <div className="container hero-grid">
        <div className="hero-copy">
          <Badge variant="soft-red" icon="sparkles" style={{ marginBottom: "1.1rem" }}>
            100&nbsp;% gratuit · sans inscription compliquée
          </Badge>
          <h1 style={{ fontSize: "clamp(2.4rem, 5.5vw, 3.9rem)", lineHeight: 1.04 }}>
            Organisez votre<br />Secret Santa en<br />
            <span style={{ color: "var(--primary)" }}>2 minutes</span> 🎅
          </h1>
          <p style={{ fontSize: "1.18rem", color: "var(--muted-foreground)", maxWidth: "30ch", marginTop: "1.1rem" }}>
            Créez un groupe, invitez vos proches, et laissez la magie du tirage opérer. Famille, amis ou collègues&nbsp;— tout le monde reçoit son cadeau&nbsp;!
          </p>
          <div className="row hero-cta" style={{ gap: "0.8rem", marginTop: "1.8rem", flexWrap: "wrap" }}>
            <Button variant="primary" size="lg" icon="gift" onClick={() => go("create")}>Créer un groupe</Button>
            <Button variant="outline" size="lg" iconRight="arrowRight" onClick={() => go("draw")}>Voir une démo de tirage</Button>
          </div>
          <div className="row" style={{ gap: "0.5rem", marginTop: "1.6rem", color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
            <span style={{ display: "inline-flex" }}>
              {["Camille Martin", "Lucas Petit", "Inès Robert", "Théo Bernard"].map((n, i) => (
                <span key={n} style={{ marginLeft: i ? -10 : 0 }}><Avatar name={n} size={34} /></span>
              ))}
            </span>
            <span><strong style={{ color: "var(--foreground)" }}>+12 000</strong> groupes déjà organisés</span>
          </div>
        </div>

        <div className="hero-art" style={{ position: "relative" }}>
          <div className="card" style={{ padding: "2rem 2rem 1.6rem", borderRadius: "1.8rem", maxWidth: 360, margin: "0 auto", position: "relative", zIndex: 2 }}>
            <div className="center"><GiftStack size={180} style={{ margin: "0 auto" }} /></div>
            <div className="hr-dot" style={{ margin: "0.5rem 0 1rem", fontSize: "0.8rem" }}>le tirage</div>
            <div className="stack" style={{ gap: "0.6rem" }}>
              <DrawRow from="Camille" to="🎁 ???" />
              <DrawRow from="Lucas" to="🎁 ???" />
              <DrawRow from="Inès" to="🎁 ???" highlight />
            </div>
          </div>
          <div className="float" style={{ position: "absolute", top: -18, right: 6, zIndex: 3 }}><SantaHat size={64} /></div>
        </div>
      </div>
    </section>
  );
}

function DrawRow({ from, to, highlight }) {
  return (
    <div className="row" style={{
      justifyContent: "space-between", padding: "0.6rem 0.8rem",
      border: "2px solid var(--border)", borderRadius: "0.8rem",
      background: highlight ? "var(--primary-soft)" : "#fff",
    }}>
      <div className="row" style={{ gap: "0.5rem" }}>
        <Avatar name={from} size={30} />
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.92rem" }}>{from}</span>
      </div>
      <Icon name="arrowRight" size={16} />
      <span className="mono" style={{ fontSize: "0.85rem", fontWeight: 700, color: highlight ? "var(--primary)" : "var(--muted-foreground)" }}>{to}</span>
    </div>
  );
}

function HowItWorks({ go }) {
  const steps = [
    { n: 1, icon: "users", color: "var(--primary)", title: "Créez votre groupe", desc: "Donnez un nom, fixez un budget et une date limite, puis ajoutez les participants par e-mail." },
    { n: 2, icon: "shuffle", color: "var(--secondary)", title: "Lancez le tirage", desc: "HoHoList attribue secrètement à chacun la personne à qui offrir. Personne ne voit le tirage des autres." },
    { n: 3, icon: "gift", color: "var(--accent)", title: "Offrez le bon cadeau", desc: "Chacun découvre son binôme, consulte sa wishlist et pioche parmi des idées cadeaux triées sur le volet." },
  ];
  return (
    <section style={{ padding: "2.5rem 0 1rem" }}>
      <div className="container">
        <div className="center" style={{ marginBottom: "2.2rem" }}>
          <span className="eyebrow" style={{ color: "var(--secondary)" }}>Comment ça marche</span>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", marginTop: "0.4rem" }}>Trois étapes, zéro prise de tête</h2>
        </div>
        <div className="steps-grid">
          {steps.map((s) => (
            <Card key={s.n} style={{ borderRadius: "1.5rem" }}>
              <div className="row" style={{ justifyContent: "space-between", marginBottom: "1rem" }}>
                <span style={{
                  width: 56, height: 56, borderRadius: "1rem", background: s.color,
                  border: "2.5px solid var(--border)", display: "inline-flex", alignItems: "center",
                  justifyContent: "center", color: s.color === "var(--accent)" ? "var(--accent-foreground)" : "#fff",
                  boxShadow: "var(--shadow-pop-sm)",
                }}><Icon name={s.icon} size={28} /></span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "2.4rem", color: "oklch(0.9 0.01 85)" }}>0{s.n}</span>
              </div>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "0.4rem" }}>{s.title}</h3>
              <p className="muted" style={{ margin: 0 }}>{s.desc}</p>
            </Card>
          ))}
        </div>
        <div className="center" style={{ marginTop: "2.2rem" }}>
          <Button variant="primary" size="lg" icon="gift" onClick={() => go("create")}>Je crée mon groupe</Button>
        </div>
      </div>
    </section>
  );
}

function Footer({ go }) {
  return (
    <footer style={{ borderTop: "2.5px solid var(--border)", marginTop: "3rem", background: "var(--secondary-soft)" }}>
      <div className="container" style={{ padding: "2rem 1.25rem" }}>
        <div className="footer-grid">
          <div>
            <Logo onClick={() => go("landing")} />
            <p className="muted" style={{ maxWidth: "32ch", marginTop: "0.6rem", fontSize: "0.9rem" }}>
              Le Secret Santa simple, joyeux et gratuit. Fait avec ❤️ pour les fêtes.
            </p>
          </div>
          <div className="footer-links">
            <strong style={{ fontFamily: "var(--font-display)" }}>Produit</strong>
            <a className="tlink" onClick={() => go("create")}>Créer un groupe</a>
            <a className="tlink" onClick={() => go("draw")}>Démo de tirage</a>
            <a className="tlink" onClick={() => go("wishlist")}>Ma wishlist</a>
          </div>
          <div className="footer-links">
            <strong style={{ fontFamily: "var(--font-display)" }}>À propos</strong>
            <a className="tlink">Confidentialité</a>
            <a className="tlink">Conditions</a>
            <a className="tlink">Contact</a>
          </div>
        </div>
        <div className="hr-dot" style={{ margin: "1.5rem 0 1rem" }}><TreeMini size={32} /></div>
        <p className="muted center" style={{ fontSize: "0.82rem", margin: 0 }}>© 2025 HoHoList · Joyeuses fêtes&nbsp;🎄</p>
      </div>
    </footer>
  );
}

function LandingPage({ go }) {
  return (
    <div>
      <AppBar go={go} current="landing" />
      <Hero go={go} />
      <div className="container" style={{ padding: "1.5rem 1.25rem 0.5rem" }}>
        <AdSlot width={728} height={90} note="728×90 · bannière" />
      </div>
      <HowItWorks go={go} />
      <Footer go={go} />
    </div>
  );
}

Object.assign(window, { LandingPage, AppBar, Logo, Footer });
