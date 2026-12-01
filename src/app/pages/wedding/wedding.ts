import { Component } from '@angular/core';
import { CategoryCatalog } from '../../shared/category-catalog/category-catalog';

@Component({
  imports: [CategoryCatalog],
  selector: 'app-wedding',
  styleUrl: './wedding.scss',
  templateUrl: './wedding.html',
})
export class Wedding {}
