import  { Component } from 'react'
import Student from './Student'
export default class App extends Component {
  render() {
    return (
      <div>
        <Student name="Ashwini" age={20}  />
      </div>
    );
  }
}
