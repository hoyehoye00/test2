// object
// 객체 리터럴 타입
// 구조적 타입 시스템 - 구조를 기준으로 타입 정의
let user: {
    id?: number; // ? 붙으면 선택적 프로퍼티-> 있어도 되고 없어도 되고
    name: string;
} = {
    id: 1,
    name: '이정환', 
};
user.id;

let dog: {
    name:string;
    color:string;
} = {
    name: "돌돌이",
    color: "brown"
}

dog.name;

user = {
    name:"홍길동",
};

let config: {
    readonly apiKey:string // readonly는 값 수정 불가, 읽기 전용
} = {
    apiKey: 'MY API KEY',
};

// congif.apiKey = 'asdfsdf';// readonly는 값 수정 불가, 읽기 전용