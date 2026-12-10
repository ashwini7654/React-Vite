import  { Component } from 'react'

export default class Student3 extends Component {
    constructor(props){
        super(props)
        this.state={name:this.props.name ,roll:this.props.roll,age:20}
    }
  render() {
    return (
      <div>
        <p>Name is :{this.state.name}</p>
        <p>Roll is :{this.state.roll}</p>
        <p>Age  is :{this.state.age}</p>
      </div>
    )
  }
}
