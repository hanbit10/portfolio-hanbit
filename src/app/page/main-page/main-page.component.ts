import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, HostListener, NgZone, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateService } from '../../service/translate.service';

type Language = 'de' | 'en';
type Project = { name: string; type: string; period: string; description: string; details: string; tech: string[]; image?: string; imageAlt?: string; demo?: string; repo?: string; progress?: boolean };

const content = {
  de: {
    experience: 'Erfahrung', projects: 'Projekte', skills: 'Kenntnisse', contact: 'Kontakt', menu: 'Menü',
    location: 'Köln, Deutschland', role: 'Softwareentwickler',
    heading: 'Vom Code zur', headingAccent: 'echten Lösung.',
    intro: 'Ich bin Hanbit Chang. Vom Informatikstudium bis zur Entwicklung betrieblicher Software hat mich eine Frage begleitet: Wie kann Technologie komplexe Abläufe einfacher machen?',
    journey: 'Mein Weg', journeyIntro: 'Von der Theorie zur praktischen Softwareentwicklung.', journeyLink: 'Meine Geschichte entdecken',
    milestones: [
      {period:'2016 – 2023',title:'Informatik als Fundament', text:'An der RWTH Aachen vertiefte ich System Engineering und Softwareverifikation. Als studentische Hilfskraft am ITA arbeitete ich mit C und Arduino an einem textilen Touchpad-Prototyp.'},
      {period:'2024',title:'Aus Ideen werden Webanwendungen', text:'In der Developer Akademie setzte ich interaktive Webanwendungen mit JavaScript, Angular und TypeScript um – vom Kanban-Board bis zum Echtzeit-Messenger.'},
      {period:'2024 – 2026',title:'Prozesse einfacher machen', text:'Während meines Militärdienstes in Südkorea entwickelte ich eine Excel-basierte Makrolösung, um administrative Abläufe zu automatisieren.'},
      {period:'Seit Nov. 2026',title:'Software im Unternehmensalltag', text:'Heute verbinde ich bei DAWAYO ERP, E-Commerce und mobile Anwendungen durch Schnittstellen, Automatisierung und Softwareentwicklung.'}
    ], caseProblem:'Die Herausforderung', caseProblemText:'Produktdaten, Bestände und Preise sollen über ERP und Onlineshop hinweg konsistent bleiben. Wiederkehrende manuelle Prozesse erschweren die Arbeit.', caseApproach:'Mein Ansatz', caseGoal:'Das Ziel', caseGoalText:'Zuverlässige Datensynchronisation und weniger manuelle Arbeit durch integrierte Prozesse.',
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
    heading: 'From code to', headingAccent: 'real solutions.',
    intro: 'I’m Hanbit Chang. From studying computer science to developing business software, one question has guided me: how can technology make complex processes simpler?',
    journey: 'My journey', journeyIntro: 'From theory to hands-on software development.', journeyLink: 'Explore my story',
    milestones: [
      {period:'2016 – 2023',title:'Computer science as a foundation', text:'At RWTH Aachen I focused on systems engineering and software verification. As a student research assistant at ITA, I worked on a textile touchpad prototype using C and Arduino.'},
      {period:'2024',title:'Turning ideas into web applications', text:'At Developer Akademie I built interactive web applications with JavaScript, Angular and TypeScript, from a Kanban board to a real-time messenger.'},
      {period:'2024 – 2026',title:'Simplifying processes', text:'During my military service in South Korea, I developed an Excel-based macro solution to automate administrative workflows.'},
      {period:'Since Nov. 2026',title:'Software in the real world', text:'Today at DAWAYO, I connect ERP, e-commerce and mobile applications through integrations, automation and software development.'}
    ], caseProblem:'The challenge', caseProblemText:'Product data, inventory and pricing need to stay consistent across ERP and the online shop. Repetitive manual workflows make that harder.', caseApproach:'My approach', caseGoal:'The goal', caseGoalText:'Reliable data synchronization and less manual work through integrated processes.',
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
  imports: [CommonModule, RouterLink],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss'
})
export class MainPageComponent implements OnInit, AfterViewInit, OnDestroy {
  language: Language = 'de';
  menuOpen = false;
  readonly email = 'mailto:chanbit10@gmail.com';
  readonly github = 'https://github.com/hanbit10';
  readonly linkedin = 'https://www.linkedin.com/in/hanbit-chang/';

  private pointer: {x: number; y: number} | null = null;
  private lightFrame = 0;
  private lit = new Set<HTMLElement>();
  private lightMedia?: MediaQueryList;
  private storyObserver?: IntersectionObserver;
  private scrollFrame = 0;

  constructor(private translations: TranslateService, private host: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngAfterViewInit(): void {
    this.lightMedia = window.matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    this.zone.runOutsideAngular(() => {
      this.host.nativeElement.addEventListener('pointermove', this.moveLight, {passive: true});
      this.host.nativeElement.addEventListener('pointerleave', this.clearLight);
      window.addEventListener('scroll', this.scheduleLight, {passive: true});
      window.addEventListener('scroll', this.updateProgress, {passive: true});
      window.addEventListener('resize', this.updateProgress, {passive: true});
      this.updateProgress();
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.storyObserver = new IntersectionObserver(entries => {
          for (const entry of entries) if (entry.isIntersecting) {
            entry.target.classList.add('story-entered');
            this.storyObserver?.unobserve(entry.target);
          }
        }, {threshold: .15});
        this.host.nativeElement.querySelectorAll('.story-step,.case-study,.project').forEach(el => this.storyObserver?.observe(el));
      }
      this.lightMedia?.addEventListener('change', this.clearLight);
    });
  }

  private updateProgress = (): void => {
    if (this.scrollFrame) return;
    this.scrollFrame = requestAnimationFrame(() => {
      this.scrollFrame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      this.host.nativeElement.style.setProperty('--reading-progress', String(max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0));
    });
  };

  private moveLight = (event: PointerEvent): void => {
    if (!this.lightMedia?.matches || event.pointerType !== 'mouse') return;
    this.pointer = {x: event.clientX, y: event.clientY};
    this.scheduleLight();
  };

  private scheduleLight = (): void => {
    if (!this.pointer || this.lightFrame) return;
    this.lightFrame = requestAnimationFrame(() => {
      this.lightFrame = 0;
      if (!this.pointer || !this.lightMedia?.matches) return;
      const {x, y} = this.pointer;
      const next = new Set<HTMLElement>();
      const targets = this.host.nativeElement.querySelectorAll<HTMLElement>(
        '.hero-title-main,.hero-title-accent,h2,h3,h4,.hero-description,.work-grid p,.story-step p,.story-intro,.case-narrative p,.project-body p,.education p,.contact-inner p,.navigation a,.wordmark-name'
      );
      // Read all geometry before writing styles to avoid repeated layout recalculation.
      const nearby = Array.from(targets).map(el => {
        const rect = el.getBoundingClientRect();
        const distance = Math.hypot(Math.max(rect.left-x,0,x-rect.right), Math.max(rect.top-y,0,y-rect.bottom));
        return {el, rect, distance};
      }).filter(({rect,distance}) => rect.width > 0 && rect.height > 0 && distance < 180);
      for (const {el,rect,distance} of nearby) {
        next.add(el);
        if (!this.lit.has(el)) el.style.setProperty('--light-base', getComputedStyle(el).color);
        el.style.setProperty('--light-x', (x-rect.left)+'px');
        el.style.setProperty('--light-y', (y-rect.top)+'px');
        el.style.setProperty('--light-strength', String(Math.max(0, .38*(1-distance/180))));
        el.classList.add('cursor-lit');
      }
      for (const el of this.lit) if (!next.has(el)) this.resetLight(el);
      this.lit = next;
    });
  };

  private resetLight(el: HTMLElement): void {
    el.classList.remove('cursor-lit');
    for (const name of ['--light-base','--light-x','--light-y','--light-strength']) el.style.removeProperty(name);
  }

  private clearLight = (): void => {
    this.pointer = null;
    if (this.lightFrame) cancelAnimationFrame(this.lightFrame);
    this.lightFrame = 0;
    for (const el of this.lit) this.resetLight(el);
    this.lit.clear();
  };

  ngOnDestroy(): void {
    this.clearLight();
    this.storyObserver?.disconnect();
    if (this.scrollFrame) cancelAnimationFrame(this.scrollFrame);
    window.removeEventListener('scroll', this.updateProgress);
    window.removeEventListener('resize', this.updateProgress);
    this.host.nativeElement.removeEventListener('pointermove', this.moveLight);
    this.host.nativeElement.removeEventListener('pointerleave', this.clearLight);
    window.removeEventListener('scroll', this.scheduleLight);
    this.lightMedia?.removeEventListener('change', this.clearLight);
  }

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
