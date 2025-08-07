let strValue : string ="2";
let numValue : number =2;
// so sanh long
console.log(strValue == numValue);
// so sanh chat
console.log(strValue === numValue);
// giai thich
/**
 * - voi toan tu ==(ss long), js/ts se ep kieu tu dong
 * => "2" (string) se duoc ep thanh so 2(number) de so sanh voi num value-> ket qua : true
 *  voi toan tu ===(ss chat) , khong co kieu ep
 * "2" la string , 2 la number -> khac kieu -> ket qua: false
 */
