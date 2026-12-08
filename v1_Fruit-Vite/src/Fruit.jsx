import React, { Component } from 'react'
import Food from "./Food"
import { choice,remove} from './helper';

export default class Fruit extends Component {
  render() {
    let randomfruit=choice(food);
    let remainingFruits=remove(food,randomfruit);
    return (
      <div>
           <p>Total fruits :{food.length}</p>
        <p>They are:{food.join()}</p>
        <p>Chosen fruit:{randomFruit}</p>
        <p>Remainig fruits :{remainingFruit.length}</p>
        <p>They are:{remainingFruit.join()}</p>
      </div>
    )
  }
}
