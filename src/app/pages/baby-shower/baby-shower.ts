import { Component } from '@angular/core';
import { CategoryCatalog } from '../../shared/category-catalog/category-catalog';

@Component({
  imports: [CategoryCatalog],
  selector: 'app-baby-shower',
  styleUrl: './baby-shower.scss',
  templateUrl: './baby-shower.html',
})
export class BabyShower {}
