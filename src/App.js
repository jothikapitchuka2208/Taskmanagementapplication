import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Loginpage from './components/Loginpage/Loginpage';
import Dashboard from './components/Dashboard/Dashboard';
import TaskDetail from './components/TaskDetail/TaskDetail';
import TaskCard from './components/TaskCard/TaskCard';
import NotFound from './components/NotFound/NotFound';


import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Loginpage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/task" element={<TaskDetail/>} />
        <Route path="/TaskCard" element={<TaskCard />} />
        <Route path="/NotFound" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;