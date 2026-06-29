import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Workout } from './feature/workout/workout';
import { Calories } from './feature/calories/calories';
import { Water } from './feature/water/water';
import { Sleep } from './feature/sleep/sleep';

export const routes: Routes = [
  {path: '', component:Home},
  {path: 'sleep', component: Sleep},
  {path: 'water', component: Water},
  {path: 'workout', component: Workout},
  {path: 'calories', component: Calories}
];
