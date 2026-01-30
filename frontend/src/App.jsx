import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cursor from "./components/Cursor";

export default function App() {
  return (
    <BrowserRouter>
      <Cursor>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Cursor>
    </BrowserRouter>
  );
}
