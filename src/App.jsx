import { LanguageProvider } from "./context/LanguageContext";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import AppRouter from "./router/AppRouter";
import "./App.css";

function App() {
  return (
    <LanguageProvider>
      <div className="container">
      <Header />
      
        <AppRouter />
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
