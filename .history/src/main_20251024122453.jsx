import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HostView />} />
        <Route path="/join" element={<JoinView />} />
      </Routes>
    </BrowserRouter>
  );
}