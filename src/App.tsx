import { useEffect, useState } from 'react'
import './App.css'
import { subjects } from './data/subjects'
import { prehistoryEvents } from './data/prehistory'
import { philosophyEvents } from './data/philosophy'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import SubjectPage from './pages/SubjectPage'

const getRoute = () => window.location.hash.slice(1) || '/'

const eventsBySubject = {
  prehistory: prehistoryEvents,
  philosophy: philosophyEvents,
}

function App() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const handleHashChange = () => setRoute(getRoute())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  if (route === '/') {
    return <HomePage />
  }

  const subjectMatch = route.match(/^\/subject\/([^/]+)$/)
  if (subjectMatch) {
    const subject = subjects.find(({ id }) => id === subjectMatch[1])
    if (subject) {
      const events =
        eventsBySubject[subject.id as keyof typeof eventsBySubject] ?? []
      return <SubjectPage subject={subject} events={events} />
    }
  }

  return <NotFoundPage />
}
export default App
