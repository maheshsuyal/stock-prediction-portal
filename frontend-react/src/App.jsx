import { BrowserRouter, Routes, Route } from "react-router-dom";
import Main from "./components/Main";
import Register from "./components/Register";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./components/Login";
const App = () => {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <div className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
