export class MyClass {
  property: unknown;

  constructor(property: unknown) {
    this.property = property;
  }

  publicMethod(): unknown {
    return this.property;
  }

  publicMethodAlternative(): string;
  publicMethodAlternative(): unknown {
    return this.property;
  }
}
