import { Routes, Route } from 'react-router';
import Landing from '@pages/landing';
import About from '@pages/about';
import Logbook from '@pages/logbook';
import '@style/style.css'

function App() {
  return (
	<Routes>
		<Route path="/" element={<Landing />} />
		<Route path="/about" element={<About />} />
		<Route path="/logbook" element={<Logbook />} />
	</Routes>
  )
}

export default App
