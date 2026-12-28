import { useState } from 'react';
import WelcomeAnimation from './components/WelcomeAnimation';
import Home from './pages/Home';

function App() {
  const [videoEnded, setVideoEnded] = useState(false);

  return (
    <div className="bg-white font-[Sora]">
      <WelcomeAnimation videoEnded={videoEnded} setVideoEnded={setVideoEnded} />
      {videoEnded && <Home />}
    </div>
  );
}

export default App;
