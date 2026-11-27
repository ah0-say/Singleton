import { Singleton } from "./Singleton";

// 같은 실행 안에서 인스턴스를 두 번 요청해 서로 다른 변수에 저장한다.
const a = Singleton.getInstance();
const b = Singleton.getInstance();

// 1. 동일 인스턴스 비교: 속성 값이 아니라 객체 참조 자체를 === 로 비교한다.
console.log("=== 동일 인스턴스 비교 ===");
console.log("a === b :", a === b);

// 2. 상태 공유 확인: 변경 전 값을 먼저 출력한다.
console.log("\n=== 상태 공유 확인 ===");
console.log(`[변경 전] b.getCounter() = ${b.getCounter()}, b.getMode() = "${b.getMode()}"`);

// 첫 번째 변수(a)로만 값을 바꾼다.
a.increment();
a.increment();
a.setMode("dark");
console.log('a.increment() 2회, a.setMode("dark") 실행');

// 두 번째 변수(b)로 읽으면 a에서 바꾼 값이 그대로 보인다.
console.log(`[변경 후] b.getCounter() = ${b.getCounter()}, b.getMode() = "${b.getMode()}"`);

// private 생성자 확인용 예시 (주석을 풀면 컴파일 오류가 발생한다)
// 생성자가 private이므로 클래스 밖에서는 new로 인스턴스를 만들 수 없다.
// tsc 오류: error TS2673: Constructor of class 'Singleton' is private and only accessible within the class declaration.
// const c = new Singleton();
