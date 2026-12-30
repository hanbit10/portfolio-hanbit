import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrbitalSceneComponent } from '../../components/orbital-scene/orbital-scene.component';
import { TranslateService } from '../../service/translate.service';

type Language = 'de' | 'en';
type Project = { name: string; type: string; period: string; description: string; details: string; tech: string[]; image?: string; imageAlt?: string; demo?: string; repo?: string; progress?: boolean };

const content = {
  de: {
    experience: 'Erfahrung', projects: 'Projekte', skills: 'Kenntnisse', contact: 'Kontakt', menu: 'Menü',
    location: 'Köln, Deutschland', role: 'Softwareentwickler',
    heading: 'Software, die', headingAccent: 'Systeme verbindet.',
    intro: 'Ich entwickle moderne Webanwendungen, integriere ERP- und E-Commerce-Systeme und automatisiere betriebliche Prozesse.',
    projectButton: 'Projekte ansehen', contactButton: 'Kontakt aufnehmen', education: 'B. Sc. Informatik, RWTH Aachen',
    focus: 'Fullstack · Integration · Automation',
    workTitle: 'Berufserfahrung', current: 'Seit Nov. 2026', company: 'Popeye GmbH (DAWAYO)', job: 'Online Team – Softwareentwicklung & E-Commerce',
    workIntro: 'Technische Weiterentwicklung von ERP, Onlinehandel und mobilen Anwendungen im produktiven Unternehmensumfeld.',
    caseTitle: 'ERP & E-Commerce Integration', caseDescription: 'Produkt-, Bestands- und Preisdaten zwischen Odoo und Shopify synchronisieren und wiederkehrende Prozesse automatisieren.',
    caseLabel: 'Vereinfachte Systemübersicht', sync: 'Datensynchronisation', automation: 'Automatisierung', data: 'Produkte · Bestände · Preise',
    workItems: [
      {title: 'ERP-Entwicklung', text: 'Python-basierte Odoo-Module für Warenwirtschaft, Bestandsmanagement und haltbarkeitsabhängige Rabatte.'},
      {title: 'Schnittstellen & Automatisierung', text: 'REST- und GraphQL-Integrationen, Analyse von Dateninkonsistenzen und Automatisierung wiederkehrender Abläufe.'},
      {title: 'Web & Mobile', text: 'Shopify-Themes mit Liquid und JavaScript; Weiterentwicklung einer Android-Anwendung mit Vite und Capacitor, inklusive Builds und Funktionstests.'}
    ],
    past: [
      {period: '12/2024 – 06/2026', name: 'Koreanische Streitkräfte', role: 'Militärdienst', text: 'Excel-basierte Automatisierung administrativer Prozesse.'},
      {period: '2017 – 2019', name: 'ITA, RWTH Aachen University', role: 'Studentische Hilfskraft', text: 'Entwicklung und Erprobung eines textilen Touchpad-Prototyps mit C und Arduino.'},
    ],
    selected: 'Ausgewählte Projekte', projectIntro: 'Vom reaktiven Frontend bis zur vollständigen Webanwendung.',
    inProgress: 'In Entwicklung', details: 'Technische Details', demo: 'Live-Demo', code: 'GitHub',
    projectsData: [
      {name: 'Lootine', type: 'Eigenes Softwareprodukt', period: 'Seit 12/2026', description: 'Eine Selfcare-Anwendung für persönliche Routinen und Produktinformationen.', details: 'Entwicklung der Anwendung mit React, Next.js und Strapi sowie Erprobung KI-gestützter Integrationen. Das Projekt ist noch in Entwicklung.', tech: ['React','Next.js','Strapi','REST'], progress: true},
      {name: 'DABubble', type: 'Echtzeit-Kommunikation', period: '2024', description: 'Eine kollaborative Messaging-Anwendung mit Channels, Direktnachrichten und reaktiven Datenflüssen.', details: 'Synchronisation von Nachrichten und Anwendungsdaten über Firebase und RxJS. Umsetzung einer responsiven Single-Page-Anwendung in Angular.', tech: ['Angular','TypeScript','RxJS','Firebase'], image:'dabubbleproject.png', imageAlt:'DABubble Messenger – Projektansicht', demo:'https://dabubble.onrender.com', repo:'https://github.com/hanbit10/dabubble'},
      {name: 'Everycent', type: 'Fullstack-Marktplatz', period: '2021 – 2022', description: 'Webanwendung zur Verwaltung von Inseraten, Produkt- und Mediendaten.', details: 'CRUD-Funktionen und REST-API mit Node.js, Express und MongoDB, verbunden mit einem Angular-Frontend.', tech: ['Angular','Node.js','Express','MongoDB'], image:'everycent.png', imageAlt:'Everycent – Design und Oberflächen', demo:'https://everycent.onrender.com/', repo:'https://github.com/hanbit10/fleemarket'},
      {name: 'JOIN', type: 'Task-Management', period: '2024', description: 'Kanban-Board für Aufgaben, Status und kollaborative Arbeitsabläufe.', details: 'Interaktive Drag-and-drop-Funktionalität und persistente Speicherung von Anwendungsdaten in Firebase.', tech: ['JavaScript','HTML','SCSS','Firebase'], image:'join.png', imageAlt:'JOIN – Kanban-Board', demo:'https://join-187.developerakademie.net/login.html', repo:'https://github.com/hanbit10/Join'}
    ] as Project[],
    skillGroups: [
      {name:'Frontend & Web', items:['Angular','React','Next.js','TypeScript','JavaScript','RxJS','HTML / CSS','Liquid']},
      {name:'Backend & Integration', items:['Python','Node.js','Express','REST APIs','GraphQL','Strapi','Firebase','MongoDB']},
      {name:'Business & Entwicklung', items:['Odoo ERP','Shopify','Capacitor','Android Studio','Git','Docker','Postman','Figma']},
    ],
    educationTitle:'Ausbildung', academy:'Developer Akademie · Weiterbildung in Frontend-Entwicklung (2024)', thesis:'Schwerpunkt: System Engineering und Softwareverifikation',
    languages:'Koreanisch (Muttersprache) · Deutsch und Englisch (sehr gute Kenntnisse)',
    contactHeading:'Lass uns ins Gespräch kommen.', contactText:'Für Fragen zu meiner Arbeit, meinen Projekten oder technischen Themen freue ich mich über eine Nachricht.',
    email:'E-Mail schreiben', imprint:'Impressum', privacy:'Datenschutz', back:'Nach oben', skip:'Zum Inhalt springen'
  },
  en: {
    experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact', menu: 'Menu',
    location: 'Cologne, Germany', role: 'Software Developer',
    heading: 'Software that', headingAccent: 'connects systems.',
    intro: 'I build modern web applications, integrate ERP and e-commerce systems, and automate business processes.',
    projectButton: 'Explore projects', contactButton: 'Get in touch', education: 'B.Sc. Computer Science, RWTH Aachen',
    focus: 'Full stack · Integration · Automation',
    workTitle: 'Professional experience', current: 'Since Nov. 2026', company: 'Popeye GmbH (DAWAYO)', job: 'Online Team – Software Development & E-Commerce',
    workIntro: 'Developing and maintaining ERP, online commerce and mobile applications in a real business environment.',
    caseTitle: 'ERP & E-commerce integration', caseDescription: 'Synchronising product, stock and pricing data between Odoo and Shopify and automating recurring processes.',
    caseLabel: 'Simplified system overview', sync: 'Data synchronisation', automation: 'Automation', data: 'Products · Stock · Prices',
    workItems: [
      {title: 'ERP development', text: 'Python-based Odoo modules for inventory management, stock and expiry-related discounts.'},
      {title: 'APIs & automation', text: 'REST and GraphQL integrations, data inconsistency analysis and automation of recurring workflows.'},
      {title: 'Web & mobile', text: 'Shopify themes with Liquid and JavaScript; Android application development with Vite and Capacitor, including builds and functional tests.'}
    ],
    past: [
      {period: '12/2024 – 06/2026', name: 'Republic of Korea Armed Forces', role: 'Military service', text: 'Excel-based automation of administrative workflows.'},
      {period: '2017 – 2019', name: 'ITA, RWTH Aachen University', role: 'Student research assistant', text: 'Development and testing of a textile touchpad prototype using C and Arduino.'},
    ],
    selected: 'Selected projects', projectIntro: 'From reactive frontends to full-stack web applications.',
    inProgress: 'In development', details: 'Technical details', demo: 'Live demo', code: 'GitHub',
    projectsData: [
      {name:'Lootine', type:'Personal software product', period:'Since 12/2026', description:'A self-care application for personal routines and product information.', details:'Developing the application with React, Next.js and Strapi, while exploring AI-powered integrations. The project is still in development.', tech:['React','Next.js','Strapi','REST'], progress:true},
      {name:'DABubble', type:'Real-time communication', period:'2024', description:'A collaborative messaging application with channels, direct messages and reactive data flows.', details:'Message and application data synchronisation using Firebase and RxJS. A responsive Angular single-page application.', tech:['Angular','TypeScript','RxJS','Firebase'], image:'dabubbleproject.png', imageAlt:'DABubble messenger project', demo:'https://dabubble.onrender.com', repo:'https://github.com/hanbit10/dabubble'},
      {name:'Everycent', type:'Full-stack marketplace', period:'2021 – 2022', description:'Web application for managing listings, product data and media.', details:'CRUD operations and a REST API built with Node.js, Express and MongoDB, connected to an Angular frontend.', tech:['Angular','Node.js','Express','MongoDB'], image:'everycent.png', imageAlt:'Everycent visual design and interfaces', demo:'https://everycent.onrender.com/', repo:'https://github.com/hanbit10/fleemarket'},
      {name:'JOIN', type:'Task management', period:'2024', description:'Kanban board for tasks, status tracking and collaborative workflows.', details:'Interactive drag-and-drop functionality and persistent application data storage with Firebase.', tech:['JavaScript','HTML','SCSS','Firebase'], image:'join.png', imageAlt:'JOIN kanban board', demo:'https://join-187.developerakademie.net/login.html', repo:'https://github.com/hanbit10/Join'}
    ] as Project[],
    skillGroups: [
      {name:'Frontend & web', items:['Angular','React','Next.js','TypeScript','JavaScript','RxJS','HTML / CSS','Liquid']},
      {name:'Backend & integration', items:['Python','Node.js','Express','REST APIs','GraphQL','Strapi','Firebase','MongoDB']},
      {name:'Business & development', items:['Odoo ERP','Shopify','Capacitor','Android Studio','Git','Docker','Postman','Figma']},
    ],
    educationTitle:'Education', academy:'Developer Akademie · Frontend development training (2024)', thesis:'Focus: System Engineering and Software Verification',
    languages:'Korean (native) · German and English (very good proficiency)',
    contactHeading:'Let’s start a conversation.', contactText:'I welcome conversations about my work, projects and technical topics.',
    email:'Send an email', imprint:'Legal notice', privacy:'Privacy policy', back:'Back to top', skip:'Skip to content'
  }
};

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [CommonModule, RouterLink, OrbitalSceneComponent],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss'
})
export class MainPageComponent implements OnInit {
  language: Language = 'de';
  menuOpen = false;
  readonly email = 'mailto:chanbit10@gmail.com';
  readonly github = 'https://github.com/hanbit10';
  readonly linkedin = 'https://www.linkedin.com/in/hanbit-chang/';

  constructor(private translations: TranslateService) {}

  ngOnInit(): void {
    this.setLanguage(localStorage.getItem('language') === 'en' ? 'en' : 'de');
  }
  get t() { return content[this.language]; }
  setLanguage(language: Language): void {
    this.language = language;
    this.translations.setLanguage(language);
    this.translations.saveCurrentLanguage();
    document.documentElement.lang = language;
    document.title = 'Hanbit Chang – ' + this.t.role;
  }
  @HostListener('document:keydown.escape')
  closeMenu(): void { this.menuOpen = false; }
}
