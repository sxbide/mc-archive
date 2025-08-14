import Navbar from './components/Navbar/Navbar.tsx';

import HomePage from './pages/Home/HomePage.tsx';
import Footer from './components/Footer/Footer.tsx';

function App() {
  return (
    <div className="App">
      <Navbar />

      <section>
        <HomePage />

      </section>

      <Footer />
    </div>
  );
}

export default App;
