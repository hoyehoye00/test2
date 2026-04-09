// number
// :type : 타입 주석(type annotation)
let num1: number = 123;
let num2: number = -123;
let num3: number = 0.123;
let num4: number = -0.123;
let num5: number = Infinity;
let num6: number = -Infinity;
let num7: number = NaN;

// num1 = "hello"; // 숫자타입에 문자 넣으면 오류

// string
let str1:string = "hello";
let str2:string = 'hello';
let str3:string = `hello`;
let str4:string = `hello ${num1}`;

// str1 = 123; string 타입에 number 넣으면 오류

// str1.toFixed() number타입에만 쓸 수 있는 메서드 사용해도 오류


// boolean
let boo1: boolean = true;
let boo2: boolean = false;

// null
let null1: null = null;

// null1 = 1; null 값 이외에는 다른 값은 담을 수가 없음

// undefined
let unde1: undefined = undefined;

// let numA: number = null;
// null 타입이 아닌 변수에 null 값을 할당할 수 없지만 "strictNullChecks": false, 하면 허용

// 리터럴 타입 (값 그 자체가 타입이 됨)
// 리터럴 -> 값
let numA: 10 = 10;
// numA = 12; 10이 아닌 다른 값 넣어도 에러

let strA: 'hello' = 'hello';

let boolA: true = true;
