// any 
// 특정 변수의 타입을 우리가 확실히 모를때
// 어떤 타입이든 가능

let anyVar: any = 10;
anyVar = "hello";
anyVar = true;
anyVar = {};
anyVar = () => {};

anyVar.toFixed();
anyVar.toUpperCase();

let num : number = 10;
num = anyVar; 
// 모든 타입의 값을 할당 받을 수 있고
// 모든 타입의 변수에 any 타입을 넣을 수 있음
// any 타입은 type 검사를 다 통과 -> 런타임의 에러가 발생할 수 있음
// 최대한 사용하지 않는 게 좋음

// unknown
let unknowVar : unknown;
unknowVar = "";
unknowVar = 1;
unknowVar = () => {}

// unknowVar.toFixed();
// num = unknowVar;
// 모든 값을 저장할 수 있지만 반대로 모든 타입 변수에 넣을 수 없음

if(typeof unknowVar === "number") {
    num = unknowVar;
}


