import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppStarter from "./pages/AppStarter";
import AppIndex from "./pages/AppIndex";
import MenuDetail from "./pages/MenuDetail";
import Checkout from "./pages/Checkout";
import PageNotFound from "./pages/PageNotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppStarter />}>
          <Route path="" element={<AppIndex />} />
          <Route path="details" element={<MenuDetail />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;