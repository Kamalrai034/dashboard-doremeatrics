import './App.css'
import { ThemeProvider } from '@mui/material'
import { theme } from './theme/theme'
import AppLayout from './components/layout/AppLayout'
import VelocityDashboard from './features/velocity/VelocityDashboard'

function App() {

  return (
    <ThemeProvider theme={theme}>
      <AppLayout>
        <VelocityDashboard />
      </AppLayout>
    </ThemeProvider>
  )
}

export default App
