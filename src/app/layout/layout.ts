import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';

@Component({
  imports: [Header, Footer, RouterOutlet],
  selector: 'app-main',
  templateUrl: './layout.html',
})
export class Layout {}
