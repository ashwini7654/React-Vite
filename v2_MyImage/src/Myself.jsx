import React, { Component } from 'react'
import car from "./images/car.jpg";
export default class Myself extends Component {
  render() {
    return (
      <div>
        <p>this is my car</p>
        <img src={car}></img>
      </div>
    )
  }
}
