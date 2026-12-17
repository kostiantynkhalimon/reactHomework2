import { useEffect, useState } from 'react'
import StatelessComponent from './StatelessComponent'

const StatefulComponent = () => {
  const [count, setCount] = useState(0)
  const [lastAction, setLastAction] = useState('Ініціалізація')

  useEffect(() => {
    document.title = `Лічильник: ${count} — React Homework 2`
  }, [count])

  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1)
    setLastAction('Збільшення (+1)')
  }

  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1)
    setLastAction('Зменшення (−1)')
  }

  const handleReset = () => {
    setCount(0)
    setLastAction('Скидання до 0')
  }

  return (
    <div className="stateful-wrapper">
      <div className="wrapper-label">StatefulComponent (керує станом через useState та useEffect)</div>
      <StatelessComponent
        title="Функціональний лічильник"
        subtitle="Стан зберігається у StatefulComponent, а StatelessComponent лише відображає передані props."
        count={count}
        lastAction={lastAction}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onReset={handleReset}
      />
    </div>
  )
}

export default StatefulComponent
