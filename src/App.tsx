// ============================================================================
// intu-rhythm — App Root
// Router + layout shell
// ============================================================================

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LibraryPage from './pages/LibraryPage';
import SessionPage from './pages/SessionPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/session/:protocolId" element={<SessionPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
        <Navbar />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
