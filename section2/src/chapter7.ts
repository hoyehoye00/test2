// void
// void -> 공허 -> 아무것도 없다.
// void -> 아무것도 없음을 의미하는 타입

function func1(): string {
    return "hello";
}

function func2(): void { // 함수의 반환 값이 없을때는 void
    console.log("hello");    
}

function func3(): undefined { // undefined는 undefined를 반환해야 함
    return undefined;
}

function func4(): null { // null 반환
    return null;
}

// void 타입으로 정의한 변수에는 어떤한 값도 담을 수 없음 오직 undefined만 담을 수 있음
let a:void;
// a = 1;
// a = 'hello';
a = undefined;
// a = null; // strictNullChecks 끄면 null도 담을 수 있음




// never
// 존재하지 않는, 불가능한 타입

// 함수가 종료될 수 없어서 함수의 반환값이 있는거 자체가 불가능한 경우 
function func5(): never {
    while(true) {}
}

// 실행되면 바로 중지 되기 때문에 반환 할 수 없음
function func6(): never {
    throw new Error();
}

// 변수에 절대! 아무런 값도 못 담는다
let aa : never;
// aa = 1;
// aa = undefined;
// aa = null;

