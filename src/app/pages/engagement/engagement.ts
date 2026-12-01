import { Component } from '@angular/core';
import { CategoryCatalog } from '../../shared/category-catalog/category-catalog';

@Component({
  imports: [CategoryCatalog],
  selector: 'app-engagement',
  styleUrl: './engagement.scss',
  templateUrl: './engagement.html',
})
export class Engagement {}
