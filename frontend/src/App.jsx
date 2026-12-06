import Navbar from './components/Navbar.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

const App = () => (
  <div className="min-h-screen">
    <Navbar />
    <main className="max-w-5xl mx-auto px-4 py-8">
      <AppRoutes />
    </main>
  </div>
)

export default App
