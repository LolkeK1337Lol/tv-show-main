
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import ShowPage from './pages/ShowPage/ShowPage'

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shows/:id" element={<ShowPage />} />
            </Routes>
        </Router>
    )
}

export default App