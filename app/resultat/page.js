"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

const emptyEtudiant = { nom: "", prenom: "", adresse: "", age: "", niveauEtude: "" };
const niveaux = ["Bac", "Bac+1", "Bac+2 (DUT/BTS)", "Licence (Bac+3)", "Master 1 (Bac+4)", "Master 2 (Bac+5)", "Doctorat", "Autre"];

function Modal({ etudiant, onSave, onClose, isNew }) {
  const [form, setForm] = useState({ ...etudiant });

  const inputStyle = {
    width: "100%", padding: "10px 12px", borderRadius: "8px",
    border: "1px solid #c8e6c9", fontSize: "14px", outline: "none",
    background: "#f9fff9", boxSizing: "border-box", color: "#1b5e20",
  };

  return (
    <div onClick={(e) => e.target === e.currentTarget && onClose()} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 100, padding: "16px"
    }}>
      <div style={{ background: "#fff", borderRadius: "14px", width: "100%", maxWidth: "480px", overflow: "hidden", boxShadow: "0 20px 60px rgba(46,125,50,0.15)" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #e8f5e9", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f9fff9" }}>
          <h3 style={{ margin: 0, fontSize: "16px", color: "#1b5e20" }}>
            {isNew ? "➕ Ajouter un étudiant" : "✏️ Modifier l'étudiant"}
          </h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#aaa" }}>✕</button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSave(form); }} style={{ padding: "20px 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {[
              { label: "Nom", field: "nom", type: "text", placeholder: "Dupont" },
              { label: "Prénom", field: "prenom", type: "text", placeholder: "Jean" },
            ].map(({ label, field, type, placeholder }) => (
              <div key={field}>
                <label style={{ display: "block", marginBottom: "5px", fontSize: "13px", color: "#2e7d32", fontWeight: "500" }}>{label}</label>
                <input type={type} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} required placeholder={placeholder} style={inputStyle} />
              </div>
            ))}
            <div style={{ gridColumn: "span 2" }}>
              <label style={{ display: "block", marginBottom: "5px", fontSize: "13px", color: "#2e7d32", fontWeight: "500" }}>Adresse</label>
              <input type="text" value={form.adresse} onChange={(e) => setForm({ ...form, adresse: e.target.value })} required placeholder="12 rue de Paris" style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "5px", fontSize: "13px", color: "#2e7d32", fontWeight: "500" }}>Âge</label>
              <input type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required min="1" placeholder="21" style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "5px", fontSize: "13px", color: "#2e7d32", fontWeight: "500" }}>Niveau d'étude</label>
              <select value={form.niveauEtude} onChange={(e) => setForm({ ...form, niveauEtude: e.target.value })} required style={inputStyle}>
                <option value="">Choisir...</option>
                {niveaux.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
            <button type="button" onClick={onClose} style={{
              flex: 1, padding: "11px", borderRadius: "8px", border: "1px solid #c8e6c9",
              background: "#fff", color: "#888", fontSize: "14px", cursor: "pointer"
            }}>Annuler</button>
            <button type="submit" style={{
              flex: 2, padding: "11px", borderRadius: "8px", border: "none",
              background: "#2e7d32", color: "#fff", fontSize: "14px", fontWeight: "600", cursor: "pointer"
            }}>{isNew ? "Ajouter" : "Sauvegarder"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DeleteConfirm({ etudiant, onConfirm, onClose }) {
  return (
    <div onClick={(e) => e.target === e.currentTarget && onClose()} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 100, padding: "16px"
    }}>
      <div style={{ background: "#fff", borderRadius: "14px", width: "100%", maxWidth: "380px", padding: "28px 24px", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}>
        <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>🗑️</div>
        <h3 style={{ margin: "0 0 8px", color: "#1b5e20" }}>Supprimer cet étudiant ?</h3>
        <p style={{ color: "#888", fontSize: "14px", marginBottom: "24px" }}>
          {etudiant.prenom} {etudiant.nom} sera retiré définitivement.
        </p>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "11px", borderRadius: "8px", border: "1px solid #c8e6c9",
            background: "#fff", color: "#888", fontSize: "14px", cursor: "pointer"
          }}>Annuler</button>
          <button onClick={onConfirm} style={{
            flex: 1, padding: "11px", borderRadius: "8px", border: "none",
            background: "#e05252", color: "#fff", fontSize: "14px", fontWeight: "600", cursor: "pointer"
          }}>Supprimer</button>
        </div>
      </div>
    </div>
  );
}

export default function ResultatPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const raw = searchParams.get("data");
  const initial = raw ? JSON.parse(decodeURIComponent(raw)) : [];
  const [etudiants, setEtudiants] = useState(initial);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");
  const [searchField, setSearchField] = useState("tout");
  const [toast, setToast] = useState(null);

  const showToast = (msg, color = "#2e7d32") => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSaveEdit = (updated) => {
    const arr = [...etudiants];
    arr[editIndex] = updated;
    setEtudiants(arr);
    setEditIndex(null);
    showToast("✅ Profil mis à jour !");
  };

  const handleAdd = (nouveau) => {
    setEtudiants([...etudiants, nouveau]);
    setShowAdd(false);
    showToast("✅ Étudiant ajouté !");
  };

  const handleDelete = () => {
    setEtudiants(etudiants.filter((_, i) => i !== deleteIndex));
    setDeleteIndex(null);
    showToast("🗑️ Étudiant supprimé.", "#e05252");
  };

  const filtered = etudiants.filter((e) => {
    const q = search.toLowerCase();
    switch (searchField) {
      case "nom":     return `${e.nom} ${e.prenom}`.toLowerCase().includes(q);
      case "adresse": return e.adresse.toLowerCase().includes(q);
      case "niveau":  return e.niveauEtude.toLowerCase().includes(q);
      default:        return `${e.nom} ${e.prenom} ${e.adresse} ${e.niveauEtude}`.toLowerCase().includes(q);
    }
  });

  const avatarColors = ["#2e7d32", "#388e3c", "#43a047", "#66bb6a", "#81c784"];

  const selectStyle = {
    padding: "10px 12px", borderRadius: "8px", border: "1px solid #c8e6c9",
    fontSize: "14px", outline: "none", background: "#fff", color: "#2e7d32", cursor: "pointer"
  };

  return (
    <main style={{ minHeight: "100vh", background: "#f1f8f1", fontFamily: "'Segoe UI', sans-serif", padding: "40px 16px" }}>

      {/* Header */}
      <div style={{ maxWidth: "600px", margin: "0 auto 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h1 style={{ fontSize: "22px", color: "#1b5e20", margin: 0 }}>🎓 Liste des Étudiants</h1>
          <p style={{ color: "#66bb6a", fontSize: "14px", marginTop: "4px" }}>{etudiants.length} étudiant{etudiants.length > 1 ? "s" : ""} enregistré{etudiants.length > 1 ? "s" : ""}</p>
        </div>
        <button onClick={() => router.push("/")} style={{
          background: "#fff", border: "1px solid #c8e6c9", color: "#2e7d32",
          borderRadius: "8px", padding: "8px 16px", fontSize: "13px", cursor: "pointer"
        }}>← Retour</button>
      </div>

      {/* Controls */}
      <div style={{ maxWidth: "600px", margin: "0 auto 20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <select value={searchField} onChange={(e) => setSearchField(e.target.value)} style={selectStyle}>
          <option value="tout">Tout</option>
          <option value="nom">Nom / Prénom</option>
          <option value="adresse">Adresse</option>
          <option value="niveau">Niveau</option>
        </select>
        <input
          type="text"
          placeholder={
            searchField === "nom"     ? "🔍 Rechercher par nom..." :
            searchField === "adresse" ? "🔍 Rechercher par adresse..." :
            searchField === "niveau"  ? "🔍 Rechercher par niveau..." :
            "🔍 Rechercher..."
          }
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1, padding: "10px 14px", borderRadius: "8px",
            border: "1px solid #c8e6c9", fontSize: "14px", outline: "none",
            background: "#fff", color: "#1b5e20", minWidth: "150px"
          }}
        />
        <button onClick={() => setShowAdd(true)} style={{
          background: "#2e7d32", color: "#fff", border: "none",
          borderRadius: "8px", padding: "10px 18px", fontSize: "14px",
          fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap"
        }}>+ Ajouter</button>
      </div>

      {/* Cards */}
      <div style={{ maxWidth: "600px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "12px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#a5d6a7" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "10px" }}>📭</div>
            <p>{search ? "Aucun résultat trouvé." : "Aucun étudiant enregistré."}</p>
          </div>
        ) : (
          filtered.map((e, i) => {
            const realIndex = etudiants.indexOf(e);
            const color = avatarColors[realIndex % avatarColors.length];
            const initiales = `${(e.prenom?.[0] || "").toUpperCase()}${(e.nom?.[0] || "").toUpperCase()}`;
            return (
              <div key={realIndex} style={{ background: "#fff", borderRadius: "12px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9", display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "46px", height: "46px", borderRadius: "12px", background: color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "15px", flexShrink: 0 }}>
                  {initiales}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: "600", color: "#1b5e20", fontSize: "15px" }}>{e.prenom} {e.nom}</div>
                  <div style={{ color: "#888", fontSize: "13px", marginTop: "2px" }}>{e.age} ans • {e.adresse}</div>
                  <span style={{ display: "inline-block", marginTop: "5px", background: "#e8f5e9", color: "#2e7d32", borderRadius: "20px", padding: "2px 10px", fontSize: "12px" }}>
                    {e.niveauEtude || "—"}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                  <button onClick={() => setEditIndex(realIndex)} style={{
                    background: "#e8f5e9", border: "none", color: "#2e7d32",
                    borderRadius: "8px", padding: "7px 14px", fontSize: "13px", cursor: "pointer"
                  }}>✏️ Modifier</button>
                  <button onClick={() => setDeleteIndex(realIndex)} style={{
                    background: "#fff0f0", border: "none", color: "#e05252",
                    borderRadius: "8px", padding: "7px 10px", fontSize: "13px", cursor: "pointer"
                  }}>🗑️</button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {editIndex !== null && <Modal etudiant={etudiants[editIndex]} onSave={handleSaveEdit} onClose={() => setEditIndex(null)} isNew={false} />}
      {showAdd && <Modal etudiant={{ ...emptyEtudiant }} onSave={handleAdd} onClose={() => setShowAdd(false)} isNew={true} />}
      {deleteIndex !== null && <DeleteConfirm etudiant={etudiants[deleteIndex]} onConfirm={handleDelete} onClose={() => setDeleteIndex(null)} />}

      {toast && (
        <div style={{
          position: "fixed", bottom: "24px", right: "24px", background: "#1b5e20",
          color: "#fff", borderRadius: "10px", padding: "12px 20px", fontSize: "14px",
          boxShadow: "0 8px 24px rgba(46,125,50,0.3)"
        }}>
          {toast.msg}
        </div>
      )}
    </main>
  );
}