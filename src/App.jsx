import React, { useState } from 'react';
import './App.css';

// Class Component
class ClassCounter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState(prevState => ({ count: prevState.count + 1 }));
  };

  decrement = () => {
    this.setState(prevState => ({
      count: prevState.count > 0 ? prevState.count - 1 : 0
    }));
  };

  render() {
    return (
      <div className="counter-component">
        <h3>Class Component</h3>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>+</button>
        <button onClick={this.decrement}>-</button>
      </div>
    );
  }
}

// Functional Component
function FunctionalCounter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  const decrement = () => {
    setCount(prevCount => (prevCount > 0 ? prevCount - 1 : 0));
  };

  return (
    <div className="counter-component">
      <h3>Functional Component</h3>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <h1>Assignment-2 Counter Application</h1>
      <div className="counter-container">
        <ClassCounter />
        <FunctionalCounter />
      </div>
    </div>
  );
}

export default App;
