import { Component } from "react";

export default class ShoppingCart extends Component {
  constructor(props)
  {
    super(props);
    this.state={items:this.props.items,count:this.props.items.length};
    setTimeout(this.updatecart,5000);
  }
  updatecart=() => {
   this.setState({
    items: [...this.state.items, "Dell Inspiron-Laptop"],
    count: (this.state.count + 1)
  })
  }
  
    render() {
    return (
      <div>
        <h1>Your cart Details</h1>
        <p>Product details:{this.state.items.join("-")}</p>
        {/* join()is convert into string where each element sepearete with comma it is default but you can give any thing to separate like i  */}
        <p>Item count:{this.state.count}</p>
      </div>
    )
  }
}
