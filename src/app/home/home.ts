import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Greet } from '../feature/greet/greet';
import { Homestatus } from '../feature/homestatus/homestatus';
import { Progresscard } from "../feature/progresscard/progresscard";

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, Greet, Homestatus, Progresscard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
