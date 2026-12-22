import { Component, input } from '@angular/core';
import { CertificationItem } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-certifications',
  standalone: true,
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss'
})
export class CertificationsComponent {
  readonly certifications = input.required<CertificationItem[]>();

  hasRecognition(item: CertificationItem): boolean {
    return item.credentialNote.toLowerCase().includes('recommendation');
  }
}
