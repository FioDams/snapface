import { Component, Input, OnInit } from '@angular/core';
import { FaceSnap as FaceSnapModel } from '../models/face-snap';

@Component({
  selector: 'app-face-snap',
  imports: [],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss',
})
export class FaceSnap implements OnInit {
  @Input() faceSnap!: FaceSnapModel;

  get buttonText(): string {
    return this.faceSnap.isSnapped ? 'Oups, unsnap!' : 'Oh Snap!';
  }

  get snapCount(): string {
    return `${this.faceSnap.snaps} snap${this.faceSnap.snaps > 1 ? 's' : ''}`;
  }

  ngOnInit(): void {}

  onToggleSnap() {
    this.faceSnap.toggleSnap();
  }
}
