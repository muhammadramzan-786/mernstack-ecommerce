import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import AuthInitializer from './components/AuthInitializer'

function App() {
  return (
    <AuthInitializer>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
    </AuthInitializer>
  )
}

export default App
