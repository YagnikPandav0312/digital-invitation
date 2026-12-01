import { Component } from '@angular/core';
import { CategoryCatalog } from '../../shared/category-catalog/category-catalog';

@Component({
  imports: [CategoryCatalog],
  selector: 'app-other',
  templateUrl: './other.html',
})
export class Other {}
