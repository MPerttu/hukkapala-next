import { useState } from "react";
import { Header } from "./components/Header";
import { MainMenu } from "./components/MainMenu";
import { Warehouse } from "./components/Warehouse";
import { Inventory } from "./components/Inventory";
import "./App.css";

// Määritellään tyyppi hukkapaloille
export interface ScrapItem {
  id: string;
  material: string;
  length: number;
  width: number;
  thickness: number;
  count: number;
}

function App() {
  const [view, setView] = useState("menu");

  // Testidataa, joka näkyy molemmissa näkymissä
  const [inventory, setInventory] = useState<ScrapItem[]>([
    {
      id: "RC22-12",
      material: "KULMATANKO S235JR",
      length: 6000,
      width: 100,
      thickness: 8,
      count: 1,
    },
    {
      id: "XR73",
      material: "PYÖRÖTANKO S355J2C+C",
      length: 4180,
      width: 30,
      thickness: 30,
      count: 1,
    },
  ]);

  return (
    <div className="app-container">
      <Header />

      <main>
        {view === "menu" && <MainMenu setView={setView} />}

        {view === "myyja" && (
          <Inventory inventory={inventory} onBack={() => setView("menu")} />
        )}

        {view === "varasto" && (
          <Warehouse
            inventory={inventory}
            setInventory={setInventory}
            onBack={() => setView("menu")}
          />
        )}
      </main>
    </div>
  );
}

export default App;
