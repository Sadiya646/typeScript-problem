const getStockStatus=(stock:number):string =>{
 
  if(stock==0){
    return "out of stock"
  }else if(stock>=1 && stock<=5){
    return "almost sold out"
  }else if(stock>=6 &&stock<=20){
    return "available"
  }
 return "in stock"
}
console.log(getStockStatus(0))
console.log(getStockStatus(3))
console.log(getStockStatus(12))
