import React, { Component } from 'react'

export default class Blinker extends Component {
    constructor(props) {
        super(props);
        this.state = { visible: true };
      }
    
      componentDidMount() {
        this.interval = setInterval(() => {
          this.setState((prevState) => ({ visible: !prevState.visible }));
        }, 1000); // Toggle visibility every second
      }
    
      componentWillUnmount() {
        clearInterval(this.interval); // Cleanup interval on unmount
      }
  render() {
    return (
        <div style={{ fontSize: '40px', fontWeight: 'bold', textAlign: 'center' }}>
        {this.state.visible ? 'I LOVE YOU ....🩷  👀' : ''}
      </div>
    )
  }
}
