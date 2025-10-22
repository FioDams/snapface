import { Routes } from '@angular/router';
import { FaceSnapList } from '@components/face-snap-list/face-snap-list';
import { SingleFaceSnap } from '@components/single-face-snap/single-face-snap';
import { LandingPage } from '@pages/landing-page/landing-page';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'facesnaps', component: FaceSnapList },
  { path: 'facesnaps/:id', component: SingleFaceSnap }
];
