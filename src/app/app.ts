import { Component } from '@angular/core';
import {
  CommonModule,
  DatePipe,
  CurrencyPipe,
  DecimalPipe,
  PercentPipe,
  SlicePipe,
  JsonPipe,
  KeyValuePipe,
  AsyncPipe
} from '@angular/common';

import { interval } from 'rxjs';
import { map } from 'rxjs/operators';

import { ProductNamePipe } from './pipes/product-name-pipe';
import { CurrentTimePipe } from './pipes/current-time-pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    CurrencyPipe,
    DecimalPipe,
    PercentPipe,
    SlicePipe,
    JsonPipe,
    KeyValuePipe,
    AsyncPipe,
    ProductNamePipe,
    CurrentTimePipe
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  product = {
    name: 'Laptop',
    price: 75999,
    discount: 0.15,
    rating: 4.823,
    launchDate: new Date(),
    tags: [
      'Angular',
      'Laptop',
      'Electronics',
      'Gaming',
      'Premium'
    ]
  };

  stock = {
    Laptop: 20,
    Mouse: 50,
    Keyboard: 30
  };

  totalProducts = 5;

  currentTime$ = interval(1000).pipe(
    map(() => new Date())
  );

}