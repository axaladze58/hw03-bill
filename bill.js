//ანგარიშის გაყოფა მეგობრებს შორის
const billTexst = "87";
const friends = 3; 
const wallet = 25;
//ტექსტქდ მოსული ანგარიშის რიცხვად გადაქცევა
const bill = Number(billTexst);
const leftover = bill % friends;
//გამოვთვალოთ თითოეულის წილი
const share = (bill - leftover)/friends;
//ლუწ-კენტობის შემოწმება
const isEvenFriends = friends % 2 === 0;
const canPay = wallet >= share && bill > 0;
const tenResult = Number("ten");
//შედეგის დაბეჭდვა
console.log("bill:", bill);
console.log("leftover:", leftover);
console.log("share",share);
console.log("isEvenFriends:", isEvenFriends);
console.log("canPay:", canPay);
console.log('Number("ten"):', tenResult);








