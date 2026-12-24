import { Component, input } from '@angular/core';

@Component({
  selector: 'app-objective-card',
  standalone: true,
  templateUrl: './objective-card.component.html',
  styleUrl: './objective-card.component.css',
})
export class ObjectiveCardComponent {
  icon = input<string>('⚡');
  title = input.required<string>();
  description = input.required<string>();
}
