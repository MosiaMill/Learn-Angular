import { Component, signal } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Hero } from './hero/hero';
import {  RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ RouterOutlet, Navbar, Footer, Hero],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  username = 'Millicent';
}
 

