import { Component, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sleep',
  imports: [CommonModule],
  templateUrl: './sleep.html',
  styleUrl: './sleep.scss',
})
export class Sleep implements OnDestroy {
  isSleeping = false;
  elapsedTime = signal('00:00:00');

  private startTime!: number;
  private timer: any;

  toggleSleep() {
    if (!this.isSleeping) {
      this.startSleep();
    } else {
      this.stopSleep();
    }
  }

  startSleep() {
    this.isSleeping = true;
    this.startTime = Date.now();

    this.timer = setInterval(() => {
      const elapsed = Date.now() - this.startTime;

      const hours = Math.floor(elapsed / 3600000);
      const minutes = Math.floor((elapsed % 3600000) / 60000);
      const seconds = Math.floor((elapsed % 60000) / 1000);

      this.elapsedTime.set(
        `${hours.toString().padStart(2, '0')}:` +
          `${minutes.toString().padStart(2, '0')}:` +
          `${seconds.toString().padStart(2, '0')}`,
      );
    }, 1000);
  }

  stopSleep() {
    clearInterval(this.timer);
    this.isSleeping = false;
    this.elapsedTime.set('00:00:00');

    // Reset if desired
    // this.elapsedTime = '00:00:00';
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }
}
