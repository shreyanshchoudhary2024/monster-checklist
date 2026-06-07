import { useState, useEffect, useMemo } from "react";
import { categories, flavors } from "./data";

const STORAGE_KEY = "monster_checklist_v1";

function loadChecked() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch { return new Set(); }
}

function saveChecked(set) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
}

export default function App() {
  const [checked, setChecked] = useState(loadChecked);
  const [activeCategory, setActiveCategory] = useState("all");
  const [indiaFilter, setIndiaFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => { saveChecked(checked); }, [checked]);

  const toggle = (id) => {
    setChecked(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const filtered = useMemo(() => {
    return flavors.filter(f => {
      if (activeCategory !== "all" && f.category !== activeCategory) return false;
      if (indiaFilter === "india" && !f.india) return false;
      if (indiaFilter === "import" && !f.indiaImport && !f.india) return false;
      if (indiaFilter === "worldwide" && (f.india || f.indiaImport)) return false;
      if (search && !f.name.toLowerCase().includes(search.toLowerCase()) &&
          !(f.note && f.note.toLowerCase().includes(search.toLowerCase()))) return false;
      return true;
    });
  }, [activeCategory, indiaFilter, search]);

  const total = flavors.length;
  const checkedCount = checked.size;
  const filteredChecked = filtered.filter(f => checked.has(f.id)).length;

  const catCounts = useMemo(() => {
    const counts = {};
    categories.forEach(c => {
      counts[c.id] = {
        total: flavors.filter(f => f.category === c.id).length,
        checked: flavors.filter(f => f.category === c.id && checked.has(f.id)).length,
      };
    });
    return counts;
  }, [checked]);

  const getIndiaStatus = (f) => {
    if (f.india) return { label: "Sold in India", color: "#39ff14", bg: "rgba(57,255,20,0.12)", dot: "🇮🇳" };
    if (f.indiaImport) return { label: "Import/Specialty", color: "#ff8c00", bg: "rgba(255,140,0,0.12)", dot: "📦" };
    return { label: "Not in India", color: "#555", bg: "rgba(80,80,80,0.1)", dot: "🌍" };
  };

  const getCatMeta = (catId) => categories.find(c => c.id === catId);

  return (
    <div className="min-h-screen claw-bg">
      <header className="sticky top-0 z-50" style={{ background: "rgba(10,10,10,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1a1a1a" }}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="monster-M text-5xl leading-none">M</div>
              <div>
                <h1 style={{ fontFamily: "'Bebas Neue', cursive", color: "#e8e8e8", fontSize: "1.75rem", letterSpacing: "0.15em", margin: 0 }}>
                  MONSTER FLAVOR CHECKLIST
                </h1>
                <p style={{ color: "#555", fontSize: "0.7rem", margin: 0 }}>Every flavor, globally. Track what you've tried.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div style={{ color: "#555", fontSize: "0.65rem", letterSpacing: "0.1em" }}>TOTAL TRIED</div>
                <div style={{ color: "#39ff14", fontFamily: "'Bebas Neue', cursive", fontSize: "1.75rem", lineHeight: 1 }}>
                  {checkedCount}<span style={{ color: "#333" }}>/{total}</span>
                </div>
              </div>
              <button
                onClick={() => { if(window.confirm("Reset all progress?")) setChecked(new Set()); }}
                className="reset-btn"
                style={{ fontSize: "0.7rem", padding: "6px 12px", borderRadius: "4px", border: "1px solid #333", color: "#555", background: "transparent", cursor: "pointer", transition: "all 0.2s" }}
              >
                RESET
              </button>
            </div>
          </div>

          <div style={{ height: "6px", borderRadius: "999px", background: "#1a1a1a" }}>
            <div className="progress-fill" style={{ height: "100%", borderRadius: "999px", width: `${(checkedCount / total) * 100}%` }} />
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <input
              type="text"
              placeholder="Search flavors…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-glow"
              style={{ flex: 1, minWidth: "180px", padding: "8px 12px", borderRadius: "6px", background: "#111", border: "1px solid #2a2a2a", color: "#e8e8e8", fontSize: "0.8rem" }}
            />
            {[
              { val: "all", label: "🌐 All" },
              { val: "india", label: "🇮🇳 India Official" },
              { val: "import", label: "📦 India Available" },
              { val: "worldwide", label: "✈️ Worldwide Only" },
            ].map(opt => (
              <button
                key={opt.val}
                onClick={() => setIndiaFilter(opt.val)}
                style={{
                  fontSize: "0.7rem", padding: "6px 12px", borderRadius: "4px", cursor: "pointer", transition: "all 0.2s",
                  border: `1px solid ${indiaFilter === opt.val ? "rgba(57,255,20,0.4)" : "#2a2a2a"}`,
                  color: indiaFilter === opt.val ? "#39ff14" : "#666",
                  background: indiaFilter === opt.val ? "rgba(57,255,20,0.1)" : "transparent",
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6" style={{ display: "flex", gap: "24px" }}>
        <aside style={{ width: "220px", flexShrink: 0 }} className="hidden lg:block">
          <div style={{ position: "sticky", top: "175px" }}>
            <SidebarBtn label="All Categories" count={total} active={activeCategory === "all"} onClick={() => setActiveCategory("all")} color="#39ff14" />
            {categories.map(cat => (
              <SidebarBtn
                key={cat.id}
                label={cat.label}
                count={catCounts[cat.id].total}
                checkedCount={catCounts[cat.id].checked}
                active={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                color={cat.color}
              />
            ))}
          </div>
        </aside>

        <main style={{ flex: 1, minWidth: 0 }}>
          <div className="lg:hidden" style={{ overflowX: "auto", paddingBottom: "12px", marginBottom: "16px" }}>
            <div style={{ display: "flex", gap: "8px", width: "max-content" }}>
              <MobileTab label={`All (${total})`} active={activeCategory === "all"} onClick={() => setActiveCategory("all")} />
              {categories.map(cat => (
                <MobileTab key={cat.id} label={`${cat.label} (${catCounts[cat.id].total})`} active={activeCategory === cat.id} onClick={() => setActiveCategory(cat.id)} />
              ))}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <p style={{ color: "#555", fontSize: "0.8rem", margin: 0 }}>
              Showing <span style={{ color: "#e8e8e8" }}>{filtered.length}</span> flavors
              {filteredChecked > 0 && <> · <span style={{ color: "#39ff14" }}>{filteredChecked} tried</span></>}
            </p>
          </div>

          {activeCategory === "all" ? (
            categories.map(cat => {
              const catFlavors = filtered.filter(f => f.category === cat.id);
              if (catFlavors.length === 0) return null;
              return (
                <section key={cat.id} style={{ marginBottom: "32px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                    <div style={{ width: "10px", height: "10px", borderRadius: "2px", background: cat.color, boxShadow: `0 0 8px ${cat.color}` }} />
                    <h2 style={{ color: cat.color, fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", margin: 0 }}>
                      {cat.label}
                    </h2>
                    <div style={{ flex: 1, height: "1px", background: `linear-gradient(to right, ${cat.color}44, transparent)` }} />
                    <span style={{ color: "#444", fontSize: "0.7rem" }}>
                      {catFlavors.filter(f => checked.has(f.id)).length}/{catFlavors.length}
                    </span>
                  </div>
                  <FlavorGrid flavors={catFlavors} checked={checked} toggle={toggle} getIndiaStatus={getIndiaStatus} getCatMeta={getCatMeta} />
                </section>
              );
            })
          ) : (
            <FlavorGrid flavors={filtered} checked={checked} toggle={toggle} getIndiaStatus={getIndiaStatus} getCatMeta={getCatMeta} />
          )}

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0", color: "#444" }}>
              <div style={{ fontSize: "4rem", marginBottom: "16px" }}>🔍</div>
              <p style={{ fontSize: "1.1rem" }}>No flavors found</p>
              <p style={{ fontSize: "0.8rem", marginTop: "4px", color: "#333" }}>Try adjusting your filters</p>
            </div>
          )}
        </main>
      </div>

      <footer style={{ textAlign: "center", padding: "32px 16px", borderTop: "1px solid #141414" }}>
        <p style={{ color: "#333", fontSize: "0.7rem", margin: "0 0 8px" }}>
          🇮🇳 India Official = sold on Blinkit/official channels &nbsp;·&nbsp; 📦 India Available = via import/specialty stores &nbsp;·&nbsp; 🌍 Worldwide Only = not available in India
        </p>
        <p style={{ color: "#222", fontSize: "0.65rem", margin: 0 }}>
          Progress saved to browser · {total} flavors catalogued · Monster Energy & all marks are property of Monster Beverage Corp.
        </p>
      </footer>
    </div>
  );
}

function SidebarBtn({ label, count, checkedCount, active, onClick, color }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%", textAlign: "left", padding: "10px 12px", borderRadius: "6px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontSize: "0.8rem", cursor: "pointer", transition: "all 0.2s", marginBottom: "2px",
        border: `1px solid ${active ? "rgba(57,255,20,0.3)" : "transparent"}`,
        color: active ? "#39ff14" : "#888",
        background: active ? "rgba(57,255,20,0.08)" : "transparent",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: color, flexShrink: 0 }} />
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
      </div>
      <div style={{ display: "flex", gap: "4px", fontSize: "0.7rem", color: "#555", flexShrink: 0 }}>
        {checkedCount > 0 && <span style={{ color: "#39ff14" }}>{checkedCount}/</span>}
        <span>{count}</span>
      </div>
    </button>
  );
}

function MobileTab({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        fontSize: "0.7rem", padding: "6px 12px", borderRadius: "4px", whiteSpace: "nowrap", cursor: "pointer",
        border: `1px solid ${active ? "rgba(57,255,20,0.4)" : "#2a2a2a"}`,
        color: active ? "#39ff14" : "#666",
        background: active ? "rgba(57,255,20,0.1)" : "transparent",
      }}
    >
      {label}
    </button>
  );
}

function FlavorGrid({ flavors, checked, toggle, getIndiaStatus, getCatMeta }) {
  return (
    <div style={{ display: "grid", gap: "8px", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
      {flavors.map(f => {
        const isChecked = checked.has(f.id);
        const status = getIndiaStatus(f);
        const cat = getCatMeta(f.category);
        return (
          <button
            key={f.id}
            onClick={() => toggle(f.id)}
            className={`animate-fade-in neon-border ${isChecked ? "checked-card" : ""}`}
            style={{
              textAlign: "left", borderRadius: "8px", padding: "12px",
              background: isChecked ? "#0d0d0d" : (cat?.bg || "#111"),
              display: "block", width: "100%", cursor: "pointer",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
              <div style={{ marginTop: "2px", flexShrink: 0 }}>
                <div style={{
                  width: "16px", height: "16px", borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center",
                  border: `1.5px solid ${isChecked ? "#39ff14" : "#333"}`,
                  background: isChecked ? "#39ff14" : "transparent",
                }}>
                  {isChecked && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="flavor-name" style={{ fontSize: "0.85rem", fontWeight: 500, lineHeight: 1.3, color: isChecked ? "#444" : "#ddd" }}>
                  {f.name}
                </div>
                {f.note && (
                  <div style={{ fontSize: "0.7rem", color: "#555", marginTop: "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {f.note}
                  </div>
                )}
                <div style={{ display: "flex", gap: "6px", marginTop: "8px", flexWrap: "wrap" }}>
                  <span style={{
                    fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase",
                    padding: "2px 6px", borderRadius: "3px",
                    background: `${cat?.color}18`, color: cat?.color, border: `1px solid ${cat?.color}30`
                  }}>
                    {cat?.label}
                  </span>
                  <span style={{
                    fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase",
                    padding: "2px 6px", borderRadius: "3px",
                    background: status.bg, color: status.color, border: `1px solid ${status.color}30`
                  }}>
                    {status.dot} {status.label}
                  </span>
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
