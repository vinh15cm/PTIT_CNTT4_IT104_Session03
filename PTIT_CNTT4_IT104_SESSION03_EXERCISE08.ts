function toNumber(value:number|string): number | null{
const parsed = typeof value ==='string' ? parseFloat(value):value;
return isNaN(parsed)? null:parsed;
}
function add(a:number | string,b:number|string):number|string{
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA !== null && numB !== null) {
    return numA + numB; // 
  }
  return ' Gia tri khong hop le';

}
function subtract(a:number|string,b:number|string):number|string{
    const numA = toNumber(a);
    const numB = toNumber(b);
    return numA !== null && numB !== null ? numA-numB:' gia tri khong hop le';
 }
 function multiply(a:number|string,b:number|string):number|string{
     const numA = toNumber(a);
    const numB = toNumber(b);
    return numA !== null && numB !== null ? numA*numB:' gia tri khong hop le'
 }
 function devide(a:number|string,b:number|string):number|string{
     const numA = toNumber(a);
    const numB = toNumber(b);
    if(numA === null||numB===null) return 'Gia tri khong hop le'
    if(numB===0) return 'Khong the chia cho 0';
    return numA /numB;
 }
 console.log(add(10,"5"));
 console.log(subtract("20","4"));
 console.log(multiply("abc",5));// ko hop le
 console.log(devide(100,"0"));// khong the chia cho 0
 
 
 
 