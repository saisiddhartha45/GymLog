import { Component } from '@angular/core';
import { ProgressSpinnerMode, MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { FormsModule, NgModel } from '@angular/forms';
import { Waterservice } from '../../shared/services/waterservice';

@Component({
  selector: 'app-water',
  imports: [MatProgressSpinnerModule, MatCardModule, FormsModule],
  templateUrl: './water.html',
  styleUrl: './water.scss',
})
export class Water {
  constructor(private waterService: Waterservice) {}
  mode: ProgressSpinnerMode = 'determinate';
  value: number = 0;

  goalwater: number = 4000;

  waterAmount: number = 0;

  totalWater: number = 0;

  getWaterintake() {
    this.totalWater += this.waterAmount;
    let waterPercentage = (this.totalWater / this.goalwater) * 100;
    this.waterService.waterIntake = this.totalWater;
    this.waterService.waterGoal = this.goalwater;
    this.waterService.waterPercentage = Number(waterPercentage.toFixed(1));
    this.value = waterPercentage;
  }
}
