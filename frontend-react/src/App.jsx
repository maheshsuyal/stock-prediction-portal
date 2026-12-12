import Header from "./components/Header"
import Main from "./components/Main"
import Footer from "./components/Footer"
const App = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <Main className="flex-grow-1"> </Main>
      <Footer />
    </div>
  );
}

export default App