import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ModeToggle } from './mode-toggle'
import { ThemeProvider } from './theme-provider'

const ModeToggleWithProvider = () => (
  <ThemeProvider>
    <ModeToggle />
  </ThemeProvider>
)

describe('ModeToggle', () => {
  test('renders theme toggle button', () => {
    render(<ModeToggleWithProvider />)
    
    expect(screen.getByRole('button')).toBeInTheDocument()
    expect(screen.getByText('Toggle theme')).toBeInTheDocument()
  })

  test('opens dropdown menu on click', async () => {
    render(<ModeToggleWithProvider />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.queryByText('Light') || screen.queryByText('Dark') || screen.queryByText('System')).toBeInTheDocument()
    })
  })
})