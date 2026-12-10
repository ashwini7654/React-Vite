import  { Component } from 'react'

export default class Student extends Component {
    constructor(props){
    super(props);
    this.state={
        name:this.props.name,
        age:this.props.age
    };

   this.updateDetail = this.updateDetail.bind(this);
   //normal funcation ke liye this undefined hota h isliye blinding krte h if arrow funaction use krte h toh blinding krne ki jarurt nhi
 }
 updateDetail() {
  this.setState({
    name:"Raushan",
    age:25
  });
}
    updateDetails = () => {
      this.setState({
        name:"RkSingh",
        age:21
      });
    }
  render() {
    return (
      <div>
        <p>Name is :{this.state.name}</p>
        <p>Roll is :{this.state.age}</p>
        <button onClick={this.updateDetails}>Arrow Fun</button><br/>
        <button onClick={this.updateDetail}> Normal fun</button>
      </div>
    )
  }
}

