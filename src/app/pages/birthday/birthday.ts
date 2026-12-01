import { Component } from '@angular/core';
import { CategoryCatalog } from '../../shared/category-catalog/category-catalog';

@Component({
  imports: [CategoryCatalog],
  selector: 'app-birthday',
  styleUrl: './birthday.scss',
  templateUrl: './birthday.html',
})
export class Birthday {}
