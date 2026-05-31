/* global React, AppBar, Footer, Button, Card, Field, Input, Badge, Icon, StarRating, Snowman */
const { useState: useStateWish } = React;

function WishlistPage({ go }) {
  const D = window.HOHO_DATA;
  const [items, setItems] = useStateWish(D.WISHLIST_SEED);
  const [title, setTitle] = useStateWish("");
  const [url, setUrl] = useStateWish("");
  const [price, setPrice] = useStateWish("");
  const [priority, setPriority] = useStateWish(3);
  const [copied, setCopied] = useStateWish(false);

  function addItem() {
    if (!title.trim()) return;
    setItems((prev) => [...prev, { id: "w" + Date.now(), title: title.trim(), url: url.trim(), price: price.trim(), priority }]);
    setTitle(""); setUrl(""); setPrice(""); setPriority(3);
  }
  function removeItem(id) { setItems((prev) => prev.filter((i) => i.id !== id)); }

  function share() {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const sorted = [...items].sort((a, b) => b.priority - a.priority);

  return (
    <div>
      <AppBar go={go} current="wishlist" />
      <div className="container container-narrow" style={{ padding: "2.5rem 1.25rem 5rem" }}>
        <Button variant="ghost" size="sm" icon="arrowLeft" onClick={() => go("draw")} style={{ marginBottom: "1rem" }}>Retour</Button>

        <div className="wish-head">
          <div className="stack" style={{ gap: "0.5rem", flex: 1, minWidth: 0 }}>
            <div><Badge variant="soft-green" icon="heart">Ma liste de souhaits</Badge></div>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)", width: "100%" }}>Mes idées cadeaux 🎁</h1>
            <p className="muted" style={{ margin: 0, maxWidth: "40ch" }}>
              Aide ton Père Noël secret&nbsp;! Ajoute ce qui te ferait vraiment plaisir.
            </p>
          </div>
          <Snowman size={110} style={{ flex: "none" }} />
        </div>

        {/* share bar */}
        <Card style={{ margin: "1.5rem 0", borderRadius: "1.3rem", background: "var(--accent-soft)" }}>
          <div className="row wish-share" style={{ justifyContent: "space-between", gap: "0.8rem" }}>
            <div className="row" style={{ gap: "0.7rem", minWidth: 0 }}>
              <Icon name="link" size={20} />
              <div className="stack" style={{ minWidth: 0 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>Partage ta wishlist</span>
                <span className="mono muted" style={{ fontSize: "0.82rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>hoholist.fr/w/INES-9X4</span>
              </div>
            </div>
            <Button variant={copied ? "secondary" : "primary"} size="sm" icon={copied ? "check" : "copy"} onClick={share}>
              {copied ? "Copié !" : "Copier le lien"}
            </Button>
          </div>
        </Card>

        {/* add form */}
        <Card style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.2rem", marginBottom: "1.1rem" }}>Ajouter une idée</h3>
          <div className="stack" style={{ gap: "1.1rem" }}>
            <Field label="Titre de l'idée" htmlFor="wtitle">
              <Input id="wtitle" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex. Théière en fonte"
                onKeyDown={(e) => e.key === "Enter" && addItem()} />
            </Field>
            <div className="form-two">
              <Field label="Lien (optionnel)">
                <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" type="url" />
              </Field>
              <Field label="Prix estimé">
                <div style={{ position: "relative" }}>
                  <Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0" min="0" style={{ paddingRight: "2.4rem" }} />
                  <span style={{ position: "absolute", right: "0.9rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted-foreground)", fontWeight: 600 }}>€</span>
                </div>
              </Field>
            </div>
            <Field label="Priorité">
              <div className="row" style={{ gap: "0.8rem" }}>
                <StarRating value={priority} onChange={setPriority} />
                <span className="helper">À quel point en as-tu envie&nbsp;?</span>
              </div>
            </Field>
            <Button variant="secondary" icon="plus" onClick={addItem} style={{ alignSelf: "flex-start" }}>Ajouter à ma liste</Button>
          </div>
        </Card>

        {/* list */}
        <div className="row" style={{ justifyContent: "space-between", marginBottom: "0.9rem" }}>
          <h3 style={{ fontSize: "1.2rem" }}>Ma liste ({items.length})</h3>
          <span className="helper">Triée par priorité</span>
        </div>
        <div className="stack" style={{ gap: "0.8rem" }}>
          {sorted.map((it) => (
            <Card key={it.id} pad={false} style={{ borderRadius: "1.1rem" }}>
              <div className="row wish-item" style={{ padding: "1rem 1.1rem", gap: "1rem", alignItems: "flex-start" }}>
                <div className="stack" style={{ flex: 1, minWidth: 0, gap: "0.4rem" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.08rem" }}>{it.title}</span>
                  <div className="row" style={{ gap: "0.6rem", flexWrap: "wrap" }}>
                    <StarRating value={it.priority} readOnly size={18} />
                    {it.price && <Badge variant="soft-red">{it.price} €</Badge>}
                    {it.url && (
                      <a className="tlink" href={it.url} rel="noopener" target="_blank" style={{ fontSize: "0.85rem", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                        <Icon name="link" size={14} /> Voir le lien
                      </a>
                    )}
                  </div>
                </div>
                <button onClick={() => removeItem(it.id)} aria-label={`Supprimer ${it.title}`}
                  style={{ border: "none", background: "transparent", cursor: "pointer", color: "var(--muted-foreground)", padding: 6, borderRadius: 8, display: "inline-flex" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--destructive)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}>
                  <Icon name="trash" size={18} />
                </button>
              </div>
            </Card>
          ))}
          {items.length === 0 && (
            <Card className="center"><p className="muted" style={{ margin: 0 }}>Ta liste est vide. Ajoute ta première idée ci-dessus&nbsp;!</p></Card>
          )}
        </div>
      </div>
      <Footer go={go} />
    </div>
  );
}

Object.assign(window, { WishlistPage });
