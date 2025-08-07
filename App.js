import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import SuportePage from './pages/SuportePage';
import MonitoramentoPage from './pages/MonitoramentoPage';

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Router>
      <Layout collapsed={collapsed} setCollapsed={setCollapsed}>
        <Routes>
          <Route path="/suporte" element={<SuportePage />} />
          <Route path="/monitoramento" element={<MonitoramentoPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;