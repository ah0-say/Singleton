# Singleton Pattern (TypeScript)

초급프로젝트 11주차 실습 — Lazy Initialization 방식의 Singleton 패턴 구현

## 1. 선택한 언어와 실행 환경

- 언어: **TypeScript** (단일 프로세스·단일 스레드 기준)
- 실행 환경 (직접 확인한 버전)

```
$ node --version
v26.13.1

$ npx tsc --version
Version 7.0.2
```

- OS: Windows 11

## 프로젝트 구조

```
singleton-ts/
├── src/
│   ├── Singleton.ts   # Singleton 클래스
│   └── main.ts        # 확인용 실행 코드
├── package.json
├── tsconfig.json      # strict 모드, 출력 경로 dist/
└── .gitignore
```

## 2. 실행 방법

```bash
npm install
npm run build
npm start
```

## 3. 실행 결과

### 동일 인스턴스 비교(===)와 상태 공유 확인

```
> singleton-ts@1.0.0 start
> node dist/main.js

=== 동일 인스턴스 비교 ===
a === b : true

=== 상태 공유 확인 ===
[변경 전] b.getCounter() = 0, b.getMode() = "default"
a.increment() 2회, a.setMode("dark") 실행
[변경 후] b.getCounter() = 2, b.getMode() = "dark"
```

### private 생성자 제한 확인

`main.ts`에 `const c = new Singleton();`을 임시로 넣고 `tsc`를 실행했을 때 나온 오류 (확인 후 원래대로 되돌림):

```
src/main.ts(28,11): error TS2673: Constructor of class 'Singleton' is private and only accessible within the class declaration.
```

## 4. 설명
싱글톤 패턴은 클래스의 인스턴스를 하나만 생성하고, 어디서든 그 인스턴스에 접근하게 하는 생성 패턴이다.

Singleton 클래스는 유일한 인스턴스를 `private static instance` 필드에 보관하며, 처음에는 이 값이 `null`이다. `getInstance()`는 `instance`가 `null`일 때만 `new Singleton()`으로 객체를 만들고, 그다음 호출부터는 보관해 둔 객체를 돌려주기 때문에 여러 번 요청해도 새 객체가 생기지 않는다. 또한 생성자가 `private`이므로 클래스 밖에서 `new Singleton()`을 쓰면 컴파일 오류가 난다. 따라서 인스턴스를 얻는 방법은 `getInstance()` 하나뿐이다.

실제로 `a`와 `b`를 따로 받아 `a === b`로 비교해 보니 `true`가 나왔는데, 이는 단순히 값이 같은 것이 아니라 두 변수가 같은 객체를 가리킨다는 뜻이다. 또한 `a`로 카운터를 2번 올리고 mode를 `"dark"`로 바꾼 뒤 `b`로 읽었을 때도 바뀐 값이 그대로 보였다. 이를 통해 두 변수가 하나의 인스턴스를 공유한다는 것을 확인할 수 있었다.