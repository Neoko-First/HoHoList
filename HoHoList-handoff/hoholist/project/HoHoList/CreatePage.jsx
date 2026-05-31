/* global React, AppBar, Footer, Button, Card, Field, Input, Badge, Avatar, Icon, GiftStack, initials */
const { useState: useStateCreate } = React;

function CreatePage({ go }) {
  const D = window.HOHO_DATA;
  const [name, setName] = useStateCreate(D.GROUP_SEED.name);
  const [budget, setBudget] = useStateCreate(D.GROUP_SEED.budget);
  const [deadline, setDeadline] = useStateCreate(D.GROUP_SEED.deadline);
  const [participants, setParticipants] = useStateCreate(D.PARTICIPANTS_SEED.slice(0, 4));
  const [pName, setPName] = useStateCreate("");
  const [pEmail, setPEmail] = useStateCreate("");
  const [drawing, setDrawing] = useStateCreate(false);

  function addParticipant() {
    const n = pName.trim();
    if (!n) return;
    setParticipants((prev) => [...prev, { id: "p" + Date.now(), name: n, email: pEmail.trim() }]);
    setPName(""); setPEmail("");
  }
  function removeParticipant(id) {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
  }
  const canDraw = participants.length >= 3 && name.trim();

  function launch() {
    if (!canDraw) return;
    setDrawing(true);
    setTimeout(() => go("draw"), 1700);
  }

  return (
    <div>
      <AppBar go={go} current="create" />
      <div className="container container-narrow" style={{ padding: "2.5rem 1.25rem 5rem" }}>
        <Button variant="ghost" size="sm" icon="arrowLeft" onClick={() => go("landing")} style={{ marginBottom: "1rem" }}>Retour</Button>
        <div className="center" style={{ marginBottom: "2rem" }}>
          <Badge variant="soft-green" icon="sparkles" style={{ marginBottom: "0.8rem" }}>Étape 1 sur 1</Badge>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.9rem)" }}>Créez votre groupe 🎄</h1>
          <p className="muted" style={{ marginTop: "0.5rem" }}>Quelques infos et c'est parti pour le tirage.</p>
        </div>

        {/* Détails du groupe */}
        <Card style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.2rem", marginBottom: "1.2rem" }}>Détails du groupe</h3>
          <div className="stack" style={{ gap: "1.1rem" }}>
            <Field label="Nom du groupe" htmlFor="gname">
              <Input id="gname" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex. Noël chez les Martin" />
            </Field>
            <div className="form-two">
              <Field label="Budget max suggéré" helper="Indicatif — pour guider les cadeaux.">
                <div style={{ position: "relative" }}>
                  <Input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} min="0" style={{ paddingRight: "2.4rem" }} />
                  <span style={{ position: "absolute", right: "0.9rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted-foreground)", fontWeight: 600 }}>€</span>
                </div>
              </Field>
              <Field label="Date limite du tirage">
                <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
              </Field>
            </div>
          </div>
        </Card>

        {/* Participants */}
        <Card>
          <div className="row" style={{ justifyContent: "space-between", marginBottom: "1.1rem" }}>
            <h3 style={{ fontSize: "1.2rem" }}>Participants</h3>
            <Badge variant={participants.length >= 3 ? "secondary" : ""}>{participants.length} ajouté{participants.length > 1 ? "s" : ""}</Badge>
          </div>

          {/* add row */}
          <div className="add-row" style={{ marginBottom: "1.2rem" }}>
            <Input value={pName} onChange={(e) => setPName(e.target.value)} placeholder="Prénom et nom"
              onKeyDown={(e) => e.key === "Enter" && addParticipant()} aria-label="Nom du participant" />
            <Input value={pEmail} onChange={(e) => setPEmail(e.target.value)} placeholder="adresse@email.fr" type="email"
              onKeyDown={(e) => e.key === "Enter" && addParticipant()} aria-label="E-mail du participant" />
            <Button variant="secondary" icon="plus" onClick={addParticipant}>Ajouter</Button>
          </div>

          {/* preview list */}
          <div className="stack" style={{ gap: "0.6rem" }}>
            {participants.map((p) => (
              <div key={p.id} className="row" style={{
                justifyContent: "space-between", padding: "0.65rem 0.8rem",
                border: "2px solid var(--border)", borderRadius: "0.9rem", background: "#fff",
              }}>
                <div className="row" style={{ gap: "0.7rem", minWidth: 0 }}>
                  <Avatar name={p.name} size={38} />
                  <div className="stack" style={{ minWidth: 0 }}>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, lineHeight: 1.2 }}>{p.name}</span>
                    <span className="muted" style={{ fontSize: "0.82rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.email || "—"}</span>
                  </div>
                </div>
                <button onClick={() => removeParticipant(p.id)} aria-label={`Retirer ${p.name}`}
                  style={{ border: "none", background: "transparent", cursor: "pointer", color: "var(--muted-foreground)", padding: 6, borderRadius: 8, display: "inline-flex" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--destructive)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}>
                  <Icon name="trash" size={18} />
                </button>
              </div>
            ))}
            {participants.length === 0 && (
              <p className="muted center" style={{ padding: "1rem" }}>Ajoutez au moins 3 participants pour lancer le tirage.</p>
            )}
          </div>

          {participants.length > 0 && participants.length < 3 && (
            <p className="helper" style={{ marginTop: "0.8rem", color: "var(--primary)" }}>
              Encore {3 - participants.length} participant{3 - participants.length > 1 ? "s" : ""} pour pouvoir tirer.
            </p>
          )}
        </Card>

        {/* CTA */}
        <div className="center" style={{ marginTop: "2rem" }}>
          <Button variant="primary" size="lg" icon="shuffle" disabled={!canDraw || drawing} onClick={launch}>
            {drawing ? "Tirage en cours…" : "Lancer le tirage 🎲"}
          </Button>
          <p className="helper" style={{ marginTop: "0.8rem" }}>Chaque participant recevra un lien privé par e-mail.</p>
        </div>
      </div>

      {drawing && <DrawingOverlay />}
      <Footer go={go} />
    </div>
  );
}

function DrawingOverlay() {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 80, background: "oklch(0.18 0.01 60 / 0.55)",
      backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div className="card card-pad center" style={{ borderRadius: "1.8rem", maxWidth: 340 }}>
        <div className="spin-slow" style={{ display: "inline-block" }}><GiftStack size={150} style={{ margin: "0 auto" }} /></div>
        <h3 style={{ fontSize: "1.4rem", marginTop: "1rem" }}>On mélange les cadeaux…</h3>
        <p className="muted" style={{ margin: "0.4rem 0 0" }}>Attribution secrète en cours&nbsp;🤫</p>
      </div>
    </div>
  );
}

Object.assign(window, { CreatePage });
