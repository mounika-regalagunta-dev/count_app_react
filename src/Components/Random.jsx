import  { Component } from 'react';

class RandomNumber extends Component {
  constructor() {
    super();
    this.state = { number: 0 };
  }

  generateRandom = () => {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    this.setState({ number: randomNum });
  };

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <h2>Random Number Generator</h2>
        <h3>{this.state.number}</h3>
        <button onClick={this.generateRandom}>Generate</button>
      </div>
    );
  }
}

export default RandomNumber;
