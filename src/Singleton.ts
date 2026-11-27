// Lazy Initialization 방식의 Singleton 클래스
// 단일 프로세스·단일 스레드 환경을 기준으로 하므로 동기화 처리는 하지 않는다.
export class Singleton {
  // 유일한 인스턴스를 보관하는 private static 필드 (처음에는 null)
  private static instance: Singleton | null = null;

  // 공유 상태: 카운터와 설정 값(mode)
  private counter: number = 0;
  private mode: string = "default";

  // 생성자를 private으로 막아서 외부에서 new Singleton()을 호출할 수 없게 한다.
  private constructor() {}

  // 인스턴스를 요청할 때마다 같은 객체를 반환한다.
  public static getInstance(): Singleton {
    if (Singleton.instance === null) {
      Singleton.instance = new Singleton(); // 최초 1회만 생성
    }
    return Singleton.instance;
  }

  // 카운터를 1 증가시킨다.
  public increment(): void {
    this.counter++;
  }

  // 현재 카운터 값을 반환한다.
  public getCounter(): number {
    return this.counter;
  }

  // 설정 값(mode)을 변경한다.
  public setMode(mode: string): void {
    this.mode = mode;
  }

  // 현재 설정 값(mode)을 반환한다.
  public getMode(): string {
    return this.mode;
  }
}
