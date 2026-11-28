import { Component } from '@angular/core';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { RouterModule } from '@angular/router';

@Component({
  imports: [Header, Footer, RouterModule],
  selector: 'app-main',
  styleUrl: './layout.scss',
  templateUrl: './layout.html',
})
export class Layout { }
