import { Routes, Route } from "react-router-dom";
import Home from "./components/pages/Home";
import Layout from "./components/pages/Layout";
import Dashboard from "./components/pages/Dashboard";
import WriteArticle from "./components/pages/WriteArticle";
import BlogTitles from "./components/pages/BlogTitles";
import Community from "./components/pages/Community";
import GenerateImages from "./components/pages/GenerateImages";
import RemoveBackground from "./components/pages/RemoveBackground";
import RemoveObject from "./components/pages/RemoveObject";
import Reviewresume from "./components/pages/Reviewresume";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="writearticle" element={<WriteArticle />} />
          <Route path="Community" element={<Community />} />
          <Route path="GenerateImages" element={<GenerateImages />} />
          <Route path="RemoveBackground" element={<RemoveBackground />} />
          <Route path="RemoveObject" element={<RemoveObject />} />
          <Route path="Reviewresume" element={<Reviewresume />} />
          <Route path="blogtitles" element={<BlogTitles />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
