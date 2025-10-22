export class FaceSnap {
  private _id: string;
  public location?: string;

  constructor(
    public title: string,
    public description: string,
    public imageUrl: string,
    public createdAt: Date,
    public snaps: number,
    private _isSnapped: boolean = false,
  ) {
    this._id = crypto.randomUUID().substring(0, 8);
  }

  get id(): string {
    return this._id;
  }

  get isSnapped(): boolean {
    return this._isSnapped;
  }

  toggleSnap(): void {
    this.snaps += this._isSnapped ? -1 : 1;
    this._isSnapped = !this._isSnapped;
  }

  setLocation(location: string): void {
    this.location = location;
  }

  withLocation(location: string): this {
    this.setLocation(location);
    return this;
  }
}
