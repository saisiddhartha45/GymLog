import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Waterservice {
  waterGoal: number = 4000;
  waterIntake: number = 0;
  waterPercentage: number = 0;
}
