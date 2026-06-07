import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Layout from "./components/shared/Layout";
import LandingPage from "./pages/LandingPage";
import GamesListPage from "./pages/GamesListPage";
import GameDetailPage from "./pages/GameDetailPage";
import DevelopersTeamPage from "./pages/DevelopersTeamPage";
import CreatorProfilePage from "./pages/CreatorProfilePage";
import CreatorsListPage from "./pages/CreatorsListPage";


  function App() {
    return (
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/games" element={<GamesListPage />} />
            <Route path="/games/:game_id" element={<GameDetailPage />} />
            <Route path="/games/:game_id/developers-team" element={<DevelopersTeamPage />} />
            <Route path="/creators" element={<CreatorsListPage />} />
            <Route path="/creators/:creator_id" element={<CreatorProfilePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    );
  }

export default App;
