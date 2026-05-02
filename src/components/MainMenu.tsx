import "./MainMenu.css";

interface MainMenuProps {
  setView: (view: string) => void;
}

export const MainMenu = ({ setView }: MainMenuProps) => {
  return (
    <div className="menu-container">
      <div className="menu-grid">
        <button className="menu-card" onClick={() => setView("myyja")}>
          <span className="menu-icon">🔍</span>
          <div className="menu-text-content">
            <span className="menu-title">MYYJÄ / LUKU</span>
            <span className="menu-subtitle">
              Selaa varastossa olevia hukkapaloja
            </span>
          </div>
        </button>

        <button className="menu-card" onClick={() => setView("varasto")}>
          <span className="menu-icon">📦</span>
          <div className="menu-text-content">
            <span className="menu-title">VARASTO / PÄIVITYS</span>
            <span className="menu-subtitle">
              Lisää ja muokkaa hukkapalamääriä
            </span>
          </div>
        </button>

        <button className="menu-card" onClick={() => setView("sahaus")}>
          <span className="menu-icon">🪚</span>
          <div className="menu-text-content">
            <span className="menu-title">SAHAUSOPTIMOIJA</span>
            <span className="menu-subtitle">Luo optimaalinen sahausohje</span>
          </div>
        </button>
      </div>
    </div>
  );
};
