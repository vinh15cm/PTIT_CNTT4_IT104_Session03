// khai bao bien voi kieu du lieu
let username: string ="Anna";
let age: number =30;
let job: string ="Developer";
// dinh nghia lai ham nhan 3 tham so
function displayInfo(name:string,age:number,job:string):void{
    console.log(`Username:${name}`);
    console.log(`Age:${age}`);
    console.log(`Job:${job}`);
}
displayInfo(username,age,job);