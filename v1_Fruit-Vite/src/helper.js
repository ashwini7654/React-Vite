function choice(food){
    let randomIndex=Math.floor(Math.random()*food.length);
    return food[randomIndex];
 }
 
 function remove(items,item){
     let arr=[...items]
     let index=arr.indexOf(item);   
     arr.splice(index,1);
     return arr;
     
 }
 export {choice,remove};