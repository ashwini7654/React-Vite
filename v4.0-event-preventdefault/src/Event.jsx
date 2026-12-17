import React, { Component } from 'react'

export default class Event extends Component {
    
  render() {
    function handleClick(e) {
        e.preventDefault();//prevent default isliye krna agr nhi kra toh form submit ho jayega or erase na ho jaye data ishko bachne ke liye prevent default krte h
        console.log('The link was Clicked');
      }
     
        
      
    return (
      <div>
        <a href="#" onClick={this.handleClick}>Click me</a>
      </div>
    )
}
  }

