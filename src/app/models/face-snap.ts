export class FaceSnap {
  constructor(
    public title: string,
    public description: string,
    public imageUrl: string,
    public createdAt: Date,
    public snaps: number,
    private _isSnapped: boolean = false,
  ) {}

  get isSnapped(): boolean {
    return this._isSnapped;
  }

  toggleSnap(): void {
    this.snaps += this._isSnapped ? -1 : 1;
    this._isSnapped = !this._isSnapped;
  }
}
