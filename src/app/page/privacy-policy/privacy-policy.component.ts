import { Component } from '@angular/core';
import { ImpressumFooterComponent } from '../../components/impressum-footer/impressum-footer.component';
import { HeaderComponent } from '../../components/header/header.component';
import { TranslateService } from '../../service/translate.service';
import { policyDE } from '../../constants/policy-de';
import { policyEN } from '../../constants/policy-en';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [ImpressumFooterComponent, HeaderComponent],
  templateUrl: './privacy-policy.component.html',
  styleUrl: './privacy-policy.component.scss',
})
export class PrivacyPolicyComponent {
  constructor(public translateService: TranslateService) {}
  get policy(): string {
    return this.translateService.currentLanguage === 'en' ? policyEN : policyDE;
  }
}
