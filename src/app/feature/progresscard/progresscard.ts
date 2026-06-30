import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Waterservice } from '../../shared/services/waterservice';
import { ProgressSpinnerMode, MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-progresscard',
  imports: [RouterLink, MatProgressSpinnerModule, MatCardModule],
  templateUrl: './progresscard.html',
  styleUrl: './progresscard.scss',
})
export class Progresscard {
  waterIntake!: number;
  mode: ProgressSpinnerMode = 'determinate';
  value: number = 22;
  waterGoal!: number;
  constructor(private waterService: Waterservice) {}
  ngOnInit(): void {
    this.waterIntake = this.waterService.waterIntake / 1000;
    this.value = this.waterService.waterPercentage;
    this.waterGoal = this.waterService.waterGoal;
  }
}
