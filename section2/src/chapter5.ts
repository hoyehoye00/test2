// enum 타입
// 여러가지 값들에 각각 이름을 부여해 열거해두고 사용하는 타입
// javascript X, 타입스크립트에서만 사용
// enum은 컴파일 결과 사라지지 않음

// 숫자형 enum
// enum Role {
//     ADMIN = 0,
//     USER = 1,
//     GUEST = 2,
// }

// 숫자 할당하지 않아도 자동으로 0,1,2 들어감
enum Role {
    ADMIN ,
    USER ,
    GUEST ,
}

enum Language {
    Korean  = 'ko',
    english  = 'en',
}


const user1 = {
    name:'이정환',
    role:Role.ADMIN, // 0 -> 관리자
    language:Language.Korean,
};
const user2 = {
    name:'홍길동',
    role:Role.USER // 1 -> 일반유저
};
const user3 = {
    name:'아무개',
    role:Role.GUEST // 2 -> 게스트
};

console.log(user1, user2, user3);
