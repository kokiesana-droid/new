import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AdminControlPanel } from './AdminControlPanel'
import simulationService from '../services/simulation.service'
import { SidebarProvider } from '../components/ui/sidebar'

vi.mock('../services/simulation.service')

const mockSimulationService = vi.mocked(simulationService) as {
  getSimulation: ReturnType<typeof vi.fn>
  startSimulation: ReturnType<typeof vi.fn>
  stopSimulation: ReturnType<typeof vi.fn>
  getCurrentSimulationTime: ReturnType<typeof vi.fn>
}

const AdminControlPanelWithProvider = () => (
  <SidebarProvider>
    <AdminControlPanel />
  </SidebarProvider>
)

describe('AdminControlPanel', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockSimulationService.getSimulation.mockResolvedValue({ message: 'No simulation running', simulationId: 0 })
    mockSimulationService.getCurrentSimulationTime.mockResolvedValue({ simulationDateTime: new Date(), simulationDay: 1 })
    mockSimulationService.stopSimulation.mockResolvedValue({ message: 'Simulation stopped' })
  })

  test('renders admin control panel', () => {
    render(<AdminControlPanelWithProvider />)
    expect(screen.getAllByText('Admin Control Panel')[0]).toBeInTheDocument()
    expect(screen.getByText('Start Simulation')).toBeInTheDocument()
    expect(screen.getByText('Reset Simulation')).toBeInTheDocument()
  })

  test('start simulation button calls service', async () => {
    mockSimulationService.startSimulation.mockResolvedValue({ message: 'Simulation started', simulationId: 1 })
    
    render(<AdminControlPanelWithProvider />)
    
    const startButton = screen.getByText('Start Simulation')
    fireEvent.click(startButton)
    
    await waitFor(() => {
      expect(mockSimulationService.startSimulation).toHaveBeenCalled()
    })
  })

  test('displays system status', async () => {
    render(<AdminControlPanelWithProvider />)
    
    await waitFor(() => {
      expect(screen.getByText('System Status')).toBeInTheDocument()
    })
  })
})