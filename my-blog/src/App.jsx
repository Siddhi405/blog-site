import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home';
import BlogDetail from './components/BlogDetail/BlogDetail';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import './index.css';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<BlogDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path='/create' element={<CreatePost/>}></Route>
        <Route path='edit/:id' element={<EditPost/>}></Route>
      </Routes>
    </Router>
  );
}

export default App;