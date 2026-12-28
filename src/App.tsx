import { useState } from 'react';
import WelcomeAnimation from './components/WelcomeAnimation';
import Home from './pages/Home';

function App() {
  const [videoEnded, setVideoEnded] = useState(false);

  return (
    <div className="bg-[#18181b]">
      <WelcomeAnimation videoEnded={videoEnded} setVideoEnded={setVideoEnded} />
      {videoEnded && <Home />}
    </div>
  );
}

export default App;
