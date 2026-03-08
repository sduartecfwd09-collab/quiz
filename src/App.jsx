import { BrowserRouter as Router } from 'react-router-dom'
import Routing from './routes/Routing'
import Navbar from './components/Navbar'
import './App.css'

function App() {

  return (
    <Router>
      <Navbar />
      <div>
        <Routing />
      </div>
    </Router>
  )
}

export default App
