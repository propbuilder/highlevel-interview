import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [serverStatus, setServerStatus] = useState('checking…');

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => res.json())
      .then((data) => setServerStatus(`connected: "${data.message}"`))
      .catch(() => setServerStatus('backend not reachable'));
  }, []);

  return (
    <div className="container">
      <h1>Hello World</h1>
      <p className="status">Backend {serverStatus}</p>
    </div>
  );
}

export default App;
