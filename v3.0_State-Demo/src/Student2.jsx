import { Component } from 'react'

export default class Student2 extends Component {
    constructor(props){
        super(props)
        this.state={name:"Sumit",roll:102}
    }
  render() {
    return (
      <div>
         <p>Name is :{this.state.name}</p>
         <p>Roll is :{this.state.roll}</p>
      </div>
    )
  }
}
