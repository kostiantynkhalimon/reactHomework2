import StatefulComponent from './components/StatefulComponent'
import ClassComponent from './components/ClassComponent'

const App = () => {
  return (
    <main className="app-container">
      <header className="page-header">
        <h1>Stateful, Stateless та Class компоненти</h1>
        <p>
          Порівняння функціонального підходу (з розділенням на stateful та stateless) і класового компонента в React.
        </p>
      </header>

      <div className="cards-grid">
        <StatefulComponent />
        <ClassComponent />
      </div>
    </main>
  )
}

export default App
