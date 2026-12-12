import { useCallback, useState } from 'react';
import './App.css';
import Footer from './components/Footer/Footer';
import PageLoader from './components/Loader/PageLoader';
import Navbar from './components/Navbar/Navbar';
import Hero from './pages/Hero/Hero';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const finishLoading = useCallback(() => setIsLoading(false), []);

  return (
    <div className="app-root">
      {isLoading && <PageLoader onComplete={finishLoading} />}
      <div className="app-content" aria-hidden={isLoading} inert={isLoading}>
        <Navbar />
        <main>
          <Hero />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
