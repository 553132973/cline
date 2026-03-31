import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Article from "./pages/Article";
import Category from "./pages/Category";
import About from "./pages/About";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="article/:id" element={<Article />} />
        <Route path="category/:name" element={<Category />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;
