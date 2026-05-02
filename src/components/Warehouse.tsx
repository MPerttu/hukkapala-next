import { useState } from "react";
import { ScrapItem } from "../App";
import "./Warehouse.css";

interface WarehouseProps {
  inventory: ScrapItem[];
  setInventory: React.Dispatch<React.SetStateAction<ScrapItem[]>>;
  onBack: () => void;
}

export const Warehouse = ({
  inventory,
  setInventory,
  onBack,
}: WarehouseProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pass, setPass] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); // Hakusana
  const [form, setForm] = useState({
    id: "",
    material: "",
    length: "",
    count: "",
  });

  // Suodatetaan lista hakusanan perusteella
  const filteredInventory = inventory.filter(
    (item) =>
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.length.toString().includes(searchTerm),
  );

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass.toLowerCase() === "hartman") setIsAuthenticated(true);
    else alert("Väärä salasana!");
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.id || !form.length) return;
    const newItem: ScrapItem = {
      id: form.id,
      material: form.material || "Materiaali",
      length: Number(form.length),
      width: 0,
      thickness: 0,
      count: Number(form.count) || 1,
    };
    setInventory([newItem, ...inventory]);
    setForm({ id: "", material: "", length: "", count: "" });
  };

  if (!isAuthenticated) {
    return (
      <div className="login-screen">
        <div className="login-card">
          <h3>VARASTON HALLINTA</h3>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Salasana"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              autoFocus
            />
            <button type="submit" className="submit-btn">
              KIRJAUDU SISÄÄN
            </button>
            <button type="button" className="text-btn" onClick={onBack}>
              Peruuta
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="view-container">
      <div className="view-header">
        <button className="back-btn" onClick={onBack}>
          ← TAKAISIN VALIKKOON
        </button>
        <span className="view-status">TILA: VARASTO</span>
      </div>

      <div className="add-section-card">
        <h3>LISÄÄ UUSI HUKKAPALA</h3>
        <form className="add-form-stack" onSubmit={handleAdd}>
          <input
            placeholder="Tuotekoodi / Materiaali"
            value={form.id}
            onChange={(e) => setForm({ ...form, id: e.target.value })}
          />
          <input
            placeholder="Koko (esim. 48x147)"
            value={form.material}
            onChange={(e) => setForm({ ...form, material: e.target.value })}
          />
          <input
            placeholder="Pituus (mm)"
            type="number"
            value={form.length}
            onChange={(e) => setForm({ ...form, length: e.target.value })}
          />
          <input
            placeholder="Määrä (kpl)"
            type="number"
            value={form.count}
            onChange={(e) => setForm({ ...form, count: e.target.value })}
          />
          <button type="submit" className="submit-btn">
            LISÄÄ VARASTOON
          </button>
        </form>
      </div>

      {/* HAKUKENTTÄ (image_96547e.png mukainen) */}
      <div className="search-container">
        <input
          className="search-input"
          placeholder="🔍 Etsi materiaalia, kokoa tai pituutta..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="inventory-cards">
        {filteredInventory.map((item) => (
          <div key={item.id} className="item-card">
            {/* ... kortin sisältö (id, pituus, napit jne.) ... */}
            <div className="item-info">
              <div className="item-top-row">
                <span className="item-id">{item.id}</span>
                <span className="length-badge">{item.length} mm</span>
              </div>
              <div className="item-details">{item.material}</div>
            </div>
            <div className="item-controls">
              <div className="counter-group">
                <button
                  className="ctrl-btn"
                  onClick={() =>
                    setInventory(
                      inventory.map((i) =>
                        i.id === item.id
                          ? { ...i, count: Math.max(0, i.count - 1) }
                          : i,
                      ),
                    )
                  }
                >
                  -
                </button>
                <span className="count-num">{item.count}</span>
                <button
                  className="ctrl-btn"
                  onClick={() =>
                    setInventory(
                      inventory.map((i) =>
                        i.id === item.id ? { ...i, count: i.count + 1 } : i,
                      ),
                    )
                  }
                >
                  +
                </button>
              </div>
              <button
                className="delete-btn"
                onClick={() =>
                  setInventory(inventory.filter((i) => i.id !== item.id))
                }
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
