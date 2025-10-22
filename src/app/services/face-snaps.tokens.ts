import { InjectionToken } from '@angular/core';
import { IFaceSnapsService } from './face-snaps.services';

export const FACE_SNAPS_SERVICE = new InjectionToken<IFaceSnapsService>('FACE_SNAPS_SERVICE');
