import { Component } from '@angular/core';
import { Header } from './header/header';
import { Body } from './body/body';
import { Footer } from './footer/footer';
import { Home } from './home/home';

@Component({
  selector: 'app-root',
  imports: [Header, Body, Footer, Home],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}