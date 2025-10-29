import { Component } from 'react';

class MessageToggle extends Component {
  constructor() {
    super();

    
    this.state = { message: "hi what you doing" };

    
    this.showAnswer = this.showAnswer.bind(this);
    this.showQuestion = this.showQuestion.bind(this);
  }

 
  showAnswer() {
    this.setState({ message: "I'm writing some React code" });
  }

  showQuestion() {
    this.setState({ message: "hi what you doing" });
  }

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <h2>Message App</h2>
        <h3>{this.state.message}</h3>
        <button onClick={()=>this.showQuestion()}>Question</button>
        <button onClick={()=>this.showAnswer()}>Answer</button>
      </div>
    );
  }
}

export default MessageToggle;
