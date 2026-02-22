import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.component.html',
  styleUrls: ['./trip-listing.component.css'],
  providers: [TripDataService]
})
export class TripListingComponent implements OnInit {

  // Signal to hold trips
  public tripsSignal = signal<Trip[]>([]);

  public message = signal<string>('');
  // Computed value for template binding
  trips = computed(() => this.tripsSignal());

  constructor(
    private tripDataService: TripDataService,
    private router: Router,
    private authService: AuthenticationService
  ) {
    console.log('trip-listing constructor');
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  private loadTrips(): void {
    this.tripDataService.getTrips()
      .subscribe({
        next: (value: Trip[]) => {
          console.log('RAW RESPONSE:', value);
          this.tripsSignal.set(value);

          if (value.length > 0) {
            this.message.set('There are ' + value.length + ' trips available.');
          } else {
            this.message.set('There were no trips retrieved from the database');
          }
          console.log(this.message());
        },
        error: (error: any) => {
          console.error('Error loading trips:', error);
          this.message.set('Error loading trips.');
        }
      });
  }

  public isLoggedIn(): boolean {
    return this.authService.isLoggedIn(); // or check localStorage token
  }

  ngOnInit(): void {
    console.log('ngOnInit');
    this.loadTrips();
  }
}