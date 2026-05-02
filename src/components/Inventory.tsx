import { useState } from "react";
import { ScrapItem } from "../App";
import "./Warehouse.css";

interface InventoryProps {
  inventory: ScrapItem[];
  onBack: () => void;
}

export const Inventory = ({ inventory, onBack }: InventoryProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredInventory = inventory.filter(
    (item) =>
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.length.toString().includes(searchTerm),
  );

  return (
    <div className="view-container">
      <div className="view-header">
        <button className="back-btn" onClick={onBack}>
          ← TAKAISIN VALIKKOON
        </button>
        <span className="view-status">TILA: MYYJÄ / LUKU</span>
      </div>

      {/* HAKUKENTTÄ MYÖS TÄNNE */}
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
            <div className="item-info">
              <div className="item-top-row">
                <span className="item-id">{item.id}</span>
                <span className="length-badge">{item.length} mm</span>
              </div>
              <div className="item-details">{item.material}</div>
            </div>
            <div className="item-count-display">
              <span className="count-label">VARASTOSSA:</span>
              <span className="count-num">{item.count}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
