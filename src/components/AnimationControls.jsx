import '../styles/AnimationControls.css';

const AnimationControls = ({ isAnimating, onToggle }) => {
  return (
    <div className="animation-controls">
      <button
        className={`control-button ${isAnimating ? 'stop' : 'start'}`}
        onClick={onToggle}
        aria-label={isAnimating ? 'Stop animation' : 'Start animation'}
      >
        {isAnimating ? '⏸ 멈추기' : '▶ 춤추기'}
      </button>
      <p className="status-text">
        {isAnimating ? '고양이가 춤추고 있어요!' : '버튼을 눌러 고양이를 춤추게 해보세요'}
      </p>
    </div>
  );
};

export default AnimationControls;
