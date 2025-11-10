import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'search-input',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './search-input.component.html',
})
export class SearchInputComponent {

  placeholder = input('Buscar');
  searchValue = output<string>();

}
