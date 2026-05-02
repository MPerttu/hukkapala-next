import "./Header.css";

export const Header = () => {
  return (
    <header className="main-header">
      <div className="header-content">
        {/* Voit lisätä logon myöhemmin img-tagilla */}
        <div className="logo-placeholder">HARTMAN</div>
        <h1 className="header-title">Hukkapalahallinta</h1>
      </div>
    </header>
  );
};
