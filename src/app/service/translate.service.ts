import { Injectable } from '@angular/core';
import { texts } from '../constants/text';

export type Language = 'de' | 'en' | 'ko';

@Injectable({providedIn: 'root'})
export class TranslateService {
  public currentLanguage: Language = this.loadCurrentLanguage();
  public loadedLanguage: Language = this.currentLanguage;
  private translations: any = texts;

  constructor() {
    document.documentElement.lang = this.currentLanguage;
  }

  getTranslation(key: string): string {
    const lookup = (language: Language) => key.split('.').reduce((value, part) => value?.[part], this.translations[language]);
    return lookup(this.currentLanguage) ?? lookup('de') ?? key;
  }

  setLanguage(language: string): void {
    this.currentLanguage = this.normalize(language);
    document.documentElement.lang = this.currentLanguage;
    this.saveCurrentLanguage();
  }

  getLanguage(): Language { return this.currentLanguage; }
  saveCurrentLanguage(): void {
    localStorage.setItem('language', this.currentLanguage);
    this.loadedLanguage = this.currentLanguage;
  }
  loadCurrentLanguage(): Language { return this.normalize(localStorage.getItem('language')); }
  private normalize(language: string | null): Language {
    return language === 'en' || language === 'ko' ? language : 'de';
  }
}
