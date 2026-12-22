import { Component, input } from '@angular/core';
import { ProfileInfo, ServiceItem } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class ServicesComponent {
  readonly services = input.required<ServiceItem[]>();
  readonly profile = input.required<ProfileInfo>();
}
