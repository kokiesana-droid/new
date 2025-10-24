import { render, screen } from '@testing-library/react'
import { EconomicFlowReporting } from './EconomicFlowReporting'
import simulationService from '../services/simulation.service'
import { SidebarProvider } from '../components/ui/sidebar'

vi.mock('../services/simulation.service')

const mockSimulationService = vi.mocked(simulationService)

const EconomicFlowReportingWithProvider = () => (
  <SidebarProvider>
    <EconomicFlowReporting />
  </SidebarProvider>
)

describe('EconomicFlowReporting', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockSimulationService.getSimulation.mockResolvedValue({ message: 'Running', simulationId: 1 })
    mockSimulationService.simulationInfo.mockResolvedValue({
      daysElapsed: 5,
      totalTrades: 100,
      activities: [],
      machinery: [],
      trucks: [],
      rawMaterials: [],
      entities: []
    })
  })

  test('renders economic flow reporting', () => {
    render(<EconomicFlowReportingWithProvider />)
    
    expect(screen.getByText('Economic Flow Reporting')).toBeInTheDocument()
    expect(screen.getByText('Total Economy Value')).toBeInTheDocument()
    expect(screen.getByText('Total Trades')).toBeInTheDocument()
    expect(screen.getByText('Current Simulation Day')).toBeInTheDocument()
  })

  test('displays live entity table', () => {
    render(<EconomicFlowReportingWithProvider />)
    
    expect(screen.getByText('Live Entity Table')).toBeInTheDocument()
    expect(screen.getByText('Entity Type')).toBeInTheDocument()
    expect(screen.getByText('Entity Name')).toBeInTheDocument()
    expect(screen.getByText('Account Value')).toBeInTheDocument()
  })

  test('shows activity feed', () => {
    render(<EconomicFlowReportingWithProvider />)
    
    expect(screen.getByText('Activity Feed')).toBeInTheDocument()
  })
})