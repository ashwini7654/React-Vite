import  { Component } from 'react'
import "./clock.css";
export default class Clock extends Component {
  constructor(props) {
    super(props)
  
    this.state = {time:new Date()};
  
    setInterval(this.updateTime,1000);
    
  }
  updateTime=()=>{
   this.setState({time:new Date()});
  }
  
  render() {
    return (
      <div className='center-container'>
        <h1>Hello Everyone  </h1>
        <p className='center-box'>current date and time: {this.state.time.toLocaleTimeString()}</p>
      </div>
    )
  }
}
