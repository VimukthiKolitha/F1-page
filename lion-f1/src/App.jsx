import {Route,Routers,BrowserRouter} from 'react-router-dom'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'

import Home from './pages/Home/Home.jsx'
import Meme from './pages/Memes/Meme.jsx'
import Races from './pages/Races/Races.jsx'
import History from './pages/History/History.jsx'
import Feedback from './pages/Feedback/Feedback.jsx'
import Profile from './pages/Profile/Profile.jsx'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <BrowserRouter>
   <Navbar />
    <Routers>
      <Route path='/' element={<Home />}/>
      <Route path='/Meme' element={<Meme />}/>
      <Route path='/Races' element={<Races />}/>
      <Route path='/History' element={<History />}/>
      <Route path='/Feedback' element={<Feedback />}/>
      <Route path='/Profile' element={<Profile />}/>
    </Routers>
    <Footer />
   </BrowserRouter>
  )
}

export default App
