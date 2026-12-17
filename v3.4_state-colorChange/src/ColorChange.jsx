import React, { Component } from 'react'

export default class ColorChange extends Component {
  constructor(props) {
    super(props)
  
    this.state = {background:"red"}
    setInterval(this.ColorChanger,2000);
  }
    ColorChanger = ()=>{
      let currColor = this.state.backgroundColor;
      currColor =
        currColor === "red" ? "blue" : currColor === "blue" ? "green" : "red";
      this.setState({ backgroundColor: currColor });
    }
       
    
  
  
  render(){
  
      let myStyle = {
        width: "100vw",
        height: "100vh",
        backgroundColor: this.state.backgroundColor,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontSize: "24px",
      };
      return <div style={myStyle}> Hello Everone</div>;
  
  }
}

