// 배열

// 배열 타입 정의 방법
// 배열요소의타입[]
let numArr: number[] = [1, 2, 3];

let strArr: string[] = ["hello", "im", "aa"];

// Array<배열요소의타입> => 제네릭문법
let boolArr: Array<boolean> = [true, false, true];


// 배열에 들어가는 요소들의 타입이 다양한 경우
let multiArr: (string | number)[] = [1, "hello"];

// 다차원 배열의 타입을 정의하는 방법
let doubleArr: number[][] = [
    [1, 2, 3],
    [4, 5]
]

// 튜플
// 길이와 타입이 고정된 배열
let tup1: [number, number] = [1, 2];

let tup2: [number, string, boolean] = [1, "2", true];

// push, pop 써도 길이가 변해도 오류 안 남
// 배열 메서드를 이용해서 push나 pop 등 이용해서 요소를 추가하거나 삭제할때 주의!
// tup1.push(1);
// tup2.pop();
// tup2.pop();
// tup2.pop();

const users: [string, number][] = [
    ["이정환", 1],
    ["이아무개", 2],
    ["김아무개", 3],
    ["빅아무개", 4],
]