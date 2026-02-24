import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";

import Home from "./pages/Home";
import About from "./pages/About";
import Initiatives from "./pages/Initiatives";
import Membership from "./pages/Membership";
import NewsPage from "./pages/NewsPage";
import Events from "./pages/Events";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import Ecosystem from "./pages/Ecosystem";

import JoinMsme from "./pages/JoinMsme";
import VendorLogin from "./pages/VendorLogin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="initiatives" element={<Initiatives />} />
        <Route path="membership" element={<Membership />} />
        <Route path="news" element={<NewsPage />} />
        <Route path="events" element={<Events />} />
        <Route path="resources" element={<Resources />} />
        <Route path="contact" element={<Contact />} />
        <Route path="ecosystem" element={<Ecosystem />} />

        <Route path="/join" element={<JoinMsme />} />
        <Route path="/vendor-login" element={<VendorLogin />} />
        
      </Route>
    </Routes>
  );
}

export default App;
