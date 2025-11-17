import useLocalStorage from './useLocalStorage'

const initialTechnologies = [
  {
    id: 1,
    title: 'React Components',
    description: 'Изучение базовых компонентов',
    status: 'not-started',
    notes: '',
    category: 'frontend'
  },
  {
    id: 2,
    title: 'Node.js Basics',
    description: 'Основы серверного JavaScript',
    status: 'not-started',
    notes: '',
    category: 'backend'
  },
  {
    id: 3,
    title: 'Базы данных',
    description: 'Изучение SQL и NoSQL',
    status: 'not-started',
    notes: '',
    category: 'backend'
  }
]

function useTechnologies() {
  const [technologies, setTechnologies] = useLocalStorage('technologies', initialTechnologies)

  const updateStatus = (techId, newStatus) => {
    setTechnologies(prev =>
      prev.map(tech =>
        tech.id === techId ? { ...tech, status: newStatus } : tech
      )
    )
  }

  const updateNotes = (techId, newNotes) => {
    setTechnologies(prev =>
      prev.map(tech =>
        tech.id === techId ? { ...tech, notes: newNotes } : tech
      )
    )
  }

  const calculateProgress = () => {
    if (technologies.length === 0) return 0
    const completed = technologies.filter(tech => tech.status === 'completed').length
    return Math.round((completed / technologies.length) * 100)
  }

  const markAllCompleted = () => {
    setTechnologies(prev =>
      prev.map(tech => ({ ...tech, status: 'completed' }))
    )
  }

  const resetAll = () => {
    setTechnologies(prev =>
      prev.map(tech => ({ ...tech, status: 'not-started' }))
    )
  }

  return {
    technologies,
    updateStatus,
    updateNotes,
    progress: calculateProgress(),
    markAllCompleted,
    resetAll
  }
}

export default useTechnologies