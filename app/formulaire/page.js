"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const defaultEtudiant = {
  nom: "",
  prenom: "",
  adresse: "",
  age: "",
  niveauEtude: "",
};

export default function FormPage() {
  const router = useRouter();
  const [etudiants, setEtudiants] = useState([{ ...defaultEtudiant }]);

  const handleChange = (index, field, value) => {
    const updated = [...etudiants];
    updated[index][field] = value;
    setEtudiants(updated);
  };

  const handleAjouter = () => {
    setEtudiants([...etudiants, { ...defaultEtudiant }]);
  };

  const handleSupprimer = (index) => {
    if (etudiants.length === 1) return;
    setEtudiants(etudiants.filter((_, i) => i !== index));
  };

  const handleAnnuler = () => {
    setEtudiants([{ ...defaultEtudiant }]);
  };

  const handleValider = (e) => {
    e.preventDefault();
    const data = encodeURIComponent(JSON.stringify(etudiants));
    router.push(`/resultat?data=${data}`);
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #c8e6c9",
    fontSize: "14px",
    outline: "none",
    background: "#f9fff9",
    boxSizing: "border-box",
    color: "#1b5e20",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "5px",
    fontSize: "13px",
    color: "#2e7d32",
    fontWeight: "500",
  };

  return (
    <main style={{ minHeight: "100vh", background: "#f1f8f1", fontFamily: "'Segoe UI', sans-serif", padding: "40px 16px" }}>

      {/* Header */}
      <div style={{ maxWidth: "520px", margin: "0 auto 28px" }}>
        <h1 style={{ fontSize: "22px", color: "#1b5e20", margin: 0 }}>📋 Fiche Candidats</h1>
        <p style={{ color: "#66bb6a", fontSize: "14px", marginTop: "4px" }}>
          {etudiants.length} étudiant{etudiants.length > 1 ? "s" : ""} dans la liste
        </p>
      </div>

      <form onSubmit={handleValider} style={{ maxWidth: "520px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "16px" }}>

        {etudiants.map((etudiant, index) => (
          <div key={index} style={{ background: "#fff", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9" }}>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <span style={{ fontSize: "14px", fontWeight: "600", color: "#2e7d32" }}>
                Étudiant {index + 1}
              </span>
              {etudiants.length > 1 && (
                <button type="button" onClick={() => handleSupprimer(index)} style={{
                  background: "#fff0f0", border: "1px solid #ffd0d0", color: "#e05252",
                  borderRadius: "6px", padding: "4px 12px", fontSize: "12px", cursor: "pointer"
                }}>
                  ✕ Retirer
                </button>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={labelStyle}>Nom</label>
                <input type="text" placeholder="Ex: Dupont" value={etudiant.nom}
                  onChange={(e) => handleChange(index, "nom", e.target.value)}
                  required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Prénom</label>
                <input type="text" placeholder="Ex: Jean" value={etudiant.prenom}
                  onChange={(e) => handleChange(index, "prenom", e.target.value)}
                  required style={inputStyle} />
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <label style={labelStyle}>Adresse</label>
                <input type="text" placeholder="Ex: 12 rue de Paris" value={etudiant.adresse}
                  onChange={(e) => handleChange(index, "adresse", e.target.value)}
                  required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Âge</label>
                <input type="number" placeholder="Ex: 21" value={etudiant.age} min="1"
                  onChange={(e) => handleChange(index, "age", e.target.value)}
                  required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Niveau d'étude</label>
                <input type="text" placeholder="Ex: Licence" value={etudiant.niveauEtude}
                  onChange={(e) => handleChange(index, "niveauEtude", e.target.value)}
                  required style={inputStyle} />
              </div>
            </div>
          </div>
        ))}

        <button type="button" onClick={handleAjouter} style={{
          background: "#fff", border: "2px dashed #a5d6a7", color: "#43a047",
          borderRadius: "12px", padding: "14px", fontSize: "14px", cursor: "pointer"
        }}>
          + Ajouter un étudiant
        </button>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <button type="submit" style={{
            background: "#2e7d32", color: "#fff", border: "none",
            borderRadius: "10px", padding: "13px", fontSize: "15px",
            fontWeight: "600", cursor: "pointer"
          }}>
            Valider ✓
          </button>
          <button type="button" onClick={handleAnnuler} style={{
            background: "#fff", color: "#888", border: "1px solid #c8e6c9",
            borderRadius: "10px", padding: "13px", fontSize: "15px", cursor: "pointer"
          }}>
            Réinitialiser
          </button>
        </div>

      </form>
    </main>
  );
}