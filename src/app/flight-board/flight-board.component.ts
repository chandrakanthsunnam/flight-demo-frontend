import { Component, OnDestroy, OnInit } from '@angular/core';
import { Flight, FlightStatus } from '../models/flight';
import { FlightService } from '../services/flight.service';

@Component({
  selector: 'app-flight-board',
  standalone: true,
  templateUrl: './flight-board.component.html',
  styleUrl: './flight-board.component.css'
})
export class FlightBoardComponent implements OnInit, OnDestroy {

  flights: Flight[] = [];
  selectedStatus: FlightStatus | 'all' = 'all';
  destination = '';

  private refreshTimer?: ReturnType<typeof setInterval>;

  constructor(private readonly flightService: FlightService) {}

  ngOnInit(): void {
    this.loadFlights();

    this.refreshTimer = setInterval(() => {
      this.loadFlights();
    }, 10000);
  }

  ngOnDestroy(): void {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
    }
  }

  loadFlights(): void {
    let result = this.flightService.getFlights();

    if (this.selectedStatus !== 'all') {
      result = result.filter(
        flight => flight.status === this.selectedStatus
      );
    }

    if (this.destination.trim()) {
      const search = this.destination.trim().toLowerCase();

      result = result.filter(
        flight => flight.destination.toLowerCase().includes(search)
      );
    }

    result.sort((a, b) => a.arrivalTime - b.arrivalTime);

    this.flights = result.slice(0, 10);
  }

  changeStatus(status: string): void {
    this.selectedStatus = status as FlightStatus | 'all';
    this.loadFlights();
  }

  searchDestination(value: string): void {
    this.destination = value;
    this.loadFlights();
  }
}