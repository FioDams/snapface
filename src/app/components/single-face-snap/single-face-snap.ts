import { Component, OnInit } from '@angular/core';
import { FaceSnap } from '../../models/face-snap';
import { FaceSnapsService } from '../../services/face-snaps.service';
import { ActivatedRoute } from '@angular/router';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-single-face-snap',
  imports: [TitleCasePipe],
  templateUrl: './single-face-snap.html',
  styleUrl: './single-face-snap.scss'
})
export class SingleFaceSnap implements OnInit {
  faceSnap!: FaceSnap;

  constructor(private faceSnapsService: FaceSnapsService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.getFaceSnap();
  }

  get buttonText(): string {
    return this.faceSnap.isSnapped ? 'Oups, unsnap!' : 'Oh Snap!';
  }

  get snapCount(): string {
    return `${this.faceSnap.snaps} snap${this.faceSnap.snaps > 1 ? 's' : ''}`;
  }

  onToggleSnap() {
    // this.faceSnapsService.snapFaceSnapById(this.faceSnap.id);
    this.faceSnap.toggleSnap();
  }

  private getFaceSnap() {
    const faceSnapId = this.route.snapshot.params['id'];
    this.faceSnap = this.faceSnapsService.getFaceSnapById(faceSnapId);
  }
}
