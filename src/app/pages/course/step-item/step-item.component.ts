import { Component, input, output } from '@angular/core';
import { StepStatus } from '../../../models/course-progress.model';

@Component({
  selector: 'app-step-item',
  standalone: true,
  templateUrl: './step-item.component.html',
  styleUrl: './step-item.component.scss',
})
export class StepItemComponent {
  readonly stepKey = input.required<string>();
  readonly stepNumber = input.required<number>();
  readonly title = input.required<string>();
  readonly description = input<string>('');
  readonly status = input.required<StepStatus>();

  readonly toggleComplete = output<string>();
  readonly selectStep = output<string>();
}
