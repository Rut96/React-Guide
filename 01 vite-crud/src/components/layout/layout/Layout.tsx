import Navbar from '../navbar/Navbar'
import Routing from '../routing/Routing'
import './Layout.css'

// Main layout component that wraps the entire application
// This component defines the overall structure with navigation and main content area
export default function Layout() {
  return (
    <div className='Layout'>
      {/* Navigation section - contains the app navigation bar */}
      <nav>
        <Navbar />
      </nav>
      {/* Main content area - contains the routed page components */}
      <main>
        <Routing />
      </main>
    </div>
  )
}
