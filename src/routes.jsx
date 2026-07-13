import { Routes, Route } from "react-router-dom";
import MainPage from "./pages/MainPage/MainPage";
import SavedNews from "./pages/SavedNews/SavedNews";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/saved-news" element={<SavedNews />} />
    </Routes>
  );
}

export default AppRoutes;
