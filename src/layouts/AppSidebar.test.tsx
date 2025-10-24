import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AppSidebar } from './AppSidebar'
import { SidebarProvider } from '../components/ui/sidebar'

const AppSidebarWithProviders = () => (
  <BrowserRouter>
    <SidebarProvider>
      <AppSidebar />
    </SidebarProvider>
  </BrowserRouter>
)

describe('AppSidebar', () => {
  test('renders sidebar with navigation items', () => {
    render(<AppSidebarWithProviders />)
    
    expect(screen.getByText('THOH')).toBeInTheDocument()
    expect(screen.getByText('Control Center')).toBeInTheDocument()
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('People')).toBeInTheDocument()
    expect(screen.getByText('Economic Flow')).toBeInTheDocument()
    expect(screen.getByText('Raw Materials')).toBeInTheDocument()
  })

  test('displays navigation section', () => {
    render(<AppSidebarWithProviders />)
    
    expect(screen.getByText('Navigation')).toBeInTheDocument()
  })
})