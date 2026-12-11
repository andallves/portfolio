/** IntersectionObserver controlável nos testes: dispare entradas com `trigger`. */
export class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = [];

  readonly observed: Element[] = [];
  disconnected = false;

  constructor(
    private readonly callback: IntersectionObserverCallback,
    readonly options?: IntersectionObserverInit
  ) {
    FakeIntersectionObserver.instances.push(this);
  }

  static get last(): FakeIntersectionObserver {
    return FakeIntersectionObserver.instances.at(-1)!;
  }

  observe(element: Element): void {
    this.observed.push(element);
  }

  disconnect(): void {
    this.disconnected = true;
  }

  trigger(entries: Partial<IntersectionObserverEntry>[]): void {
    this.callback(
      entries as IntersectionObserverEntry[],
      this as unknown as IntersectionObserver
    );
  }
}

type WindowWithObserver = { IntersectionObserver?: unknown };

/** Troca o IntersectionObserver da janela; devolve a função que desfaz a troca. */
export function installFakeIntersectionObserver(): () => void {
  const win = window as unknown as WindowWithObserver;
  const original = win.IntersectionObserver;
  FakeIntersectionObserver.instances = [];
  win.IntersectionObserver = FakeIntersectionObserver;
  return () => (win.IntersectionObserver = original);
}

/** Remove o IntersectionObserver da janela, simulando navegador sem suporte. */
export function removeIntersectionObserver(): () => void {
  const win = window as unknown as WindowWithObserver;
  const original = win.IntersectionObserver;
  delete win.IntersectionObserver;
  return () => (win.IntersectionObserver = original);
}
