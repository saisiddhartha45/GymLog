import { Component } from '@angular/core';

@Component({
  selector: 'app-greet',
  imports: [],
  templateUrl: './greet.html',
  styleUrl: './greet.scss',
})
export class Greet {

  greet = "";
  name = "Siddu"
  time = new Date().getHours();

  constructor(){
    if(this.time < 12) this.greet = "Morning"
    else if (this.time < 18) this.greet = "AfterNoon"
    else this.greet = "Evening"
  }
}
