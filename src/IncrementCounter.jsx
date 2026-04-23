import React, { Component } from "react";

class IncrementCounter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  handleIncrement = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div style={{ marginBottom: "20px" }}>
        <h2>Increment Counter</h2>
        <h3>{this.state.count}</h3>
        <button onClick={this.handleIncrement}>
          Increment
        </button>
      </div>
    );
  }
}

export default IncrementCounter;