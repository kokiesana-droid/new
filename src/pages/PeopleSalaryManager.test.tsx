import { render, screen, waitFor } from '@testing-library/react'
import { PeopleSalaryManager } from './PeopleSalaryManager'
import simulationService from '../services/simulation.service'
import { SidebarProvider } from '../components/ui/sidebar'

vi.mock('../services/simulation.service')

const mockSimulationService = vi.mocked(simulationService)

const PeopleSalaryManagerWithProvider = () => (
  <SidebarProvider>
    <PeopleSalaryManager />
  </SidebarProvider>
)

describe('PeopleSalaryManager', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('renders people salary manager', () => {
    mockSimulationService.getPeople.mockResolvedValue([])
    
    render(<PeopleSalaryManagerWithProvider />)
    
    expect(screen.getByText('People and salary manager')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Search')).toBeInTheDocument()
  })

  test('displays people data', async () => {
    const mockPeople = [
      { id: 1, salary: 5000, phone: { model: { name: 'iPhone' } }, phoneWorking: true }
    ]
    mockSimulationService.getPeople.mockResolvedValue(mockPeople)
    
    render(<PeopleSalaryManagerWithProvider />)
    
    await waitFor(() => {
      expect(screen.getByText('1')).toBeInTheDocument()
      expect(screen.getByText('Đ 5,000')).toBeInTheDocument()
    })
  })

  test('shows error message on API failure', async () => {
    mockSimulationService.getPeople.mockResolvedValue({ error: 'API Error' })
    
    render(<PeopleSalaryManagerWithProvider />)
    
    await waitFor(() => {
      expect(screen.getByText('API Error')).toBeInTheDocument()
    })
  })
})