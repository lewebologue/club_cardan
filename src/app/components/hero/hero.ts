import { Component } from '@angular/core';
import { CountUpDirective } from 'ngx-countup';

@Component({
  selector: 'app-hero',
  imports: [CountUpDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {}
