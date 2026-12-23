import { useState, useEffect } from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

import "./App.css";
import Home from "./Screens/Home";
import NavBar from "./Components/NavBar";
import Footer from "./Components/Footer";
import Research1 from "./Screens/Research/Research-1";
import Research2 from "./Screens/Research/Research-2";
import Research3 from "./Screens/Research/Research-3";
import Publications from "./Screens/AllPublications";
import ResearchGroup from "./Screens/ResearchGroup";

// The theme is set on <html data-theme="..."> before first paint by a small
// inline script in public/index.html (saved choice, else the OS preference).
const currentTheme = () =>
  document.documentElement.getAttribute("data-theme") || "light";

function App() {
  const [theme, setTheme] = useState(currentTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      // storage can be unavailable (private mode); the choice then lasts for the visit
    }
  };

  return (
    <Router>
      <div>
        <NavBar theme={theme} onToggleTheme={toggleTheme} />
        <Switch>
          <Route path="/investigating-structural-dynamics" component={Research1} />
          <Route path="/identifying-chemical-impurities" component={Research2} />
          <Route path="/probing-quantum-phenomena" component={Research3} />
          <Route path="/publications" component={Publications} />
          <Route path="/research-group" component={ResearchGroup} />
          <Route path="/" component={Home} />
        </Switch>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
