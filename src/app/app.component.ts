import { Component } from '@angular/core';
import { FlightBoardComponent } from './flight-board/flight-board.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FlightBoardComponent],
  template: '<app-flight-board></app-flight-board>'
})
export class AppComponent {}