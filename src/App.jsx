import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import AddTask from './pages/AddTask';
import { TaskProvider } from './context/TaskContext';
import SideBar from './components/SideBar';
import './styles/global.css';


const App = () => {
  return (
    <Router>
      <TaskProvider>
        <SideBar />

        <Routes>
          <Route exact path="/" component={Home} />
          <Route path="/add-task" component={AddTask} />
        </Routes>
      </TaskProvider>
    </Router>
  );
};

export default App;