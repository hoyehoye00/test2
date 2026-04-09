// 타입 별칭
type User = {
    id:number;
    name:string;
    nickname:string;
    birth:string;
    bio:string;
    location:string;
}

let user: User = {
    id: 1,
    name: '이정환',
    nickname: 'aa',
    birth: '1991.11.11',
    bio : '안녕하세요',
    location:'부천시',
}

let user2: User = {
    id: 2,
    name: '홍길동',
    nickname: 'aa',
    birth: '1991.11.11',
    bio : '안녕하세요',
    location:'부천시',
}

// 인덱스 시그니처
type countryCodes = {
    [key : string] : string;
};

let countryCodes: countryCodes = {
    Korea : 'ko',
    UnitedState : 'us',
    UnitedKingdom : 'uk',
};

type countryNuberCodes = {
    [key:string] : number; // 이 규칙을 위반하지 않으면 모든 객체 허용, 아무런 프로퍼티가 없으면 위반할게 없기때문에 가능
    Korea:number; // 반드시 적어줘야 한다면 프로퍼티 추가
};

let countryNuberCodes: countryNuberCodes = {
    Korea : 410,
    UnitedState : 840,
    UnitedKingdom : 826,
};