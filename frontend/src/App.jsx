// import './App.css'
import Navigation from './components/Navigation'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Overview from './routes/Overview'
import Settings from './routes/Settings'
import Archive from './routes/Archive'
import Longterm from './routes/Longterm'
import Statistics from './routes/Statistics'
import { SnackbarProvider } from './util/snackbar/SnackbarContext'

function App() {

    return (
        <SnackbarProvider>
            <BrowserRouter>
                <Navigation />
                <Routes>
                    <Route path="/" element={<Overview />} />
                    <Route path="/longterm" element={<Longterm />} />
                    <Route path="/archive" element={<Archive />} />
                    <Route path="/statistics" element={<Statistics />} />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
            </BrowserRouter>
        </SnackbarProvider>
    )
}

export default App
