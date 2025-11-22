import { useState } from 'react';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import './styles/App.css';

function App() {
  const [isAnimating, setIsAnimating] = useState(false);

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="title">춤추는 고양이</h1>
        <p className="subtitle">귀여운 고양이와 함께 춤을 춰보세요!</p>
      </header>

      <main className="main-content">
        <DancingCat isAnimating={isAnimating} />
        <AnimationControls
          isAnimating={isAnimating}
          onToggle={toggleAnimation}
        />
      </main>

      <footer className="app-footer">
        <p>Made with React + Vite</p>
      </footer>
    </div>
  );
}

export default App;
