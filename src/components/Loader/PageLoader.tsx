import { useEffect, useState } from 'react';
import './PageLoader.css';

interface PageLoaderProps {
  onComplete: () => void;
}

const PageLoader = ({ onComplete }: PageLoaderProps) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setIsExiting(true), 1050);
    const completeTimer = window.setTimeout(onComplete, 1400);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`page-loader${isExiting ? ' page-loader-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="loader-content">
        <div className="loader-monogram">A</div>
        <p className="loader-name">ADEESHA</p>
        <p className="loader-caption">A universe of ideas, coming into view.</p>
        <div className="loader-progress" aria-hidden="true">
          <span />
        </div>
        <span className="loader-index">PLEASE WAIT</span>
      </div>
    </div>
  );
};

export default PageLoader;
