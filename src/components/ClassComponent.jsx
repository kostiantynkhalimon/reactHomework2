import { Component } from 'react'

class ClassComponent extends Component {
  constructor(props) {
    super(props)
    this.state = {
      count: 0,
      lastAction: 'Ініціалізація (constructor)',
    }
  }

  componentDidMount() {
    console.log('ClassComponent змонтовано (componentDidMount)')
  }

  componentDidUpdate(_prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log(`ClassComponent оновлено: ${prevState.count} → ${this.state.count}`)
    }
  }

  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
      lastAction: 'Збільшення (+1)',
    }))
  }

  handleDecrement = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
      lastAction: 'Зменшення (−1)',
    }))
  }

  handleReset = () => {
    this.setState({
      count: 0,
      lastAction: 'Скидання до 0',
    })
  }

  render() {
    const { count, lastAction } = this.state

    return (
      <div className="stateful-wrapper">
        <div className="wrapper-label">ClassComponent (додаткове завдання — класовий компонент)</div>
        <section className="card">
          <div className="badge badge-class">Class Component</div>
          <h2>Класовий лічильник</h2>
          <p className="subtitle">
            Відтворює ту саму логіку через this.state, this.setState та методи життєвого циклу.
          </p>

          <div className="counter-value" aria-live="polite">
            {count}
          </div>

          <p className="action-log">Остання дія: {lastAction}</p>

          <div className="button-group">
            <button className="btn btn-secondary" type="button" onClick={this.handleDecrement}>
              −1
            </button>
            <button className="btn btn-primary" type="button" onClick={this.handleIncrement}>
              +1
            </button>
            <button className="btn btn-outline" type="button" onClick={this.handleReset}>
              Скинути
            </button>
          </div>
        </section>
      </div>
    )
  }
}

export default ClassComponent
