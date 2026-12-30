import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, HostListener, NgZone, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language, TranslateService } from '../../service/translate.service';

type Project = { name: string; type: string; period: string; description: string; details: string; tech: string[]; image?: string; imageAlt?: string; demo?: string; repo?: string; progress?: boolean };

const content = {
  de: {
    experience: 'Erfahrung', projects: 'Projekte', skills: 'Kenntnisse', contact: 'Kontakt', menu: 'Menü', navigation: 'Hauptnavigation', languageLabel: 'Sprache', languageTitle: 'Sprachen',
    professionalTitle: 'Berufliches Projekt', professionalName: 'DAWAYO – ERP, E-Commerce & Mobile', professionalDescription: 'Odoo-Entwicklung, Shopify-Integration, Prozessautomatisierung und Weiterentwicklung einer Android-Anwendung im Unternehmensumfeld.', professionalLink: 'Praxisprojekt ansehen',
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
      {title: 'Web & Mobile', text: 'Shopify-Themes mit Liquid und JavaScript; Weiterentwicklung einer Android-Anwendung mit Vite und Capacitor, inklusive Builds und Funktionstests. Arbeit mit Git, Docker und Odoo.sh-Staging-Umgebungen.'}
    ],
    selected: 'Ausgewählte Projekte', projectIntro: 'Berufliche Softwareentwicklung und eigene Anwendungen.',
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
    experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact', menu: 'Menu', navigation: 'Main navigation', languageLabel: 'Language', languageTitle: 'Languages',
    professionalTitle: 'Professional project', professionalName: 'DAWAYO – ERP, e-commerce & mobile', professionalDescription: 'Odoo development, Shopify integration, process automation and Android application development in a business environment.', professionalLink: 'Explore the case study',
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
      {title: 'Web & mobile', text: 'Shopify themes with Liquid and JavaScript; Android application development with Vite and Capacitor, including builds and functional tests. Working with Git, Docker and Odoo.sh staging environments.'}
    ],
    selected: 'Selected projects', projectIntro: 'Professional software development and personal applications.',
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
  },
  ko: {
    experience: '실무 경험', projects: '프로젝트', skills: '기술 역량', contact: '연락처', menu: '메뉴', navigation: '주요 메뉴', languageLabel: '언어', languageTitle: '언어 능력',
    professionalTitle: '실무 프로젝트', professionalName: 'DAWAYO – ERP, 이커머스 및 모바일', professionalDescription: '기업 환경에서 Odoo 개발, Shopify 연동, 업무 자동화 및 Android 앱 개선을 진행합니다.', professionalLink: '실무 프로젝트 보기',
    location: '독일 쾰른', role: '소프트웨어 개발자',
    heading: '코드에서', headingAccent: '실질적인 해결책으로.',
    intro: '안녕하세요, 개발자 장한빛입니다. 컴퓨터공학을 공부하고 기업용 소프트웨어를 개발하며 한 가지 질문을 고민해 왔습니다. 기술로 복잡한 업무를 어떻게 더 간단하게 만들 수 있을까요?',
    journey: '개발자로 걸어온 길', journeyIntro: '이론에서 실무 소프트웨어 개발까지.', journeyLink: '나의 이야기 보기',
    milestones: [
      {period:'2016 – 2023',title:'컴퓨터공학의 기초를 다지다',text:'RWTH 아헨 공과대학교에서 시스템 엔지니어링과 소프트웨어 검증을 공부했습니다. ITA 학생 연구 보조원으로 C와 Arduino를 활용한 섬유 터치패드 프로토타입 개발에 참여했습니다.'},
      {period:'2024',title:'아이디어를 웹 애플리케이션으로',text:'Developer Akademie에서 JavaScript, Angular, TypeScript를 활용하여 칸반 보드부터 실시간 메신저까지 인터랙티브 웹 애플리케이션을 개발했습니다.'},
      {period:'2024 – 2026',title:'복잡한 업무를 간단하게',text:'대한민국 군 복무 중 Excel 매크로를 개발하여 반복적인 행정 업무를 자동화했습니다.'},
      {period:'2026년 11월 – 현재',title:'기업 현장에서의 소프트웨어 개발',text:'현재 DAWAYO에서 API 연동, 업무 자동화 및 소프트웨어 개발을 통해 ERP, 이커머스, 모바일 앱을 연결하고 있습니다.'}
    ],
    caseProblem:'해결해야 할 문제',caseProblemText:'ERP와 온라인 쇼핑몰 간 상품, 재고, 가격 데이터를 일관되게 유지해야 하며 반복적인 수작업은 업무 효율을 낮춥니다.',
    caseApproach:'해결 접근 방식',caseGoal:'개발 목표',caseGoalText:'시스템 연동을 통한 안정적인 데이터 동기화와 수작업 감소.',
    projectButton:'프로젝트 보기',contactButton:'연락하기',education:'RWTH 아헨 컴퓨터공학 학사 (B.Sc.)',
    focus:'풀스택 · 시스템 연동 · 자동화',
    workTitle:'실무 경험',current:'2026년 11월 – 현재',company:'Popeye GmbH (DAWAYO)',job:'온라인팀 – 소프트웨어 개발 및 이커머스',
    workIntro:'실제 기업 운영 환경에서 ERP, 온라인 쇼핑몰 및 모바일 애플리케이션을 개발하고 개선합니다.',
    caseTitle:'ERP 및 이커머스 시스템 연동',caseDescription:'Odoo와 Shopify 간 상품, 재고, 가격 데이터를 동기화하고 반복적인 업무 프로세스를 자동화합니다.',
    caseLabel:'시스템 구조 개요',sync:'데이터 동기화',automation:'자동화',data:'상품 · 재고 · 가격',
    workItems:[
      {title:'ERP 개발',text:'Python 기반 Odoo 모듈을 개발하여 상품 및 재고 관리, 가격 프로세스와 유통기한별 할인 기능을 개선합니다.'},
      {title:'API 연동 및 자동화',text:'REST·GraphQL 연동, 데이터 불일치 분석 및 반복적인 업무 자동화를 진행합니다.'},
      {title:'웹 및 모바일',text:'Liquid와 JavaScript 기반 Shopify 테마 개발, Vite와 Capacitor를 활용한 Android 앱 개선 및 기능 테스트를 진행합니다. Git, Docker, Odoo.sh 스테이징 환경을 사용합니다.'}
    ],
    selected:'주요 프로젝트',projectIntro:'기업 실무 개발과 개인 애플리케이션.',
    inProgress:'개발 중',details:'기술 상세',demo:'라이브 데모',code:'GitHub',
    projectsData:[
      {name:'Lootine',type:'개인 소프트웨어 제품',period:'2026년 12월 – 현재',description:'개인 루틴과 제품 정보를 관리하는 자기관리 애플리케이션.',details:'React, Next.js, Strapi 기반으로 개발하며 AI 활용 연동을 실험하고 있습니다. 현재 개발 중인 프로젝트입니다.',tech:['React','Next.js','Strapi','REST'],progress:true},
      {name:'DABubble',type:'실시간 커뮤니케이션',period:'2024',description:'채널, 다이렉트 메시지 및 반응형 데이터 흐름을 지원하는 협업 메시징 애플리케이션.',details:'Firebase와 RxJS로 메시지 및 애플리케이션 데이터를 동기화하고 Angular로 반응형 SPA를 구현했습니다.',tech:['Angular','TypeScript','RxJS','Firebase'],image:'dabubbleproject.png',imageAlt:'DABubble 메신저 프로젝트 화면',demo:'https://dabubble.onrender.com',repo:'https://github.com/hanbit10/dabubble'},
      {name:'Everycent',type:'풀스택 마켓플레이스',period:'2021 – 2022',description:'상품 게시글과 제품·미디어 데이터를 관리하는 웹 애플리케이션.',details:'Node.js, Express, MongoDB 기반 CRUD 기능과 REST API를 Angular 프론트엔드와 연동했습니다.',tech:['Angular','Node.js','Express','MongoDB'],image:'everycent.png',imageAlt:'Everycent 디자인 및 인터페이스',demo:'https://everycent.onrender.com/',repo:'https://github.com/hanbit10/fleemarket'},
      {name:'JOIN',type:'업무 관리',period:'2024',description:'작업, 상태 및 협업 흐름을 관리하는 칸반 보드.',details:'드래그 앤 드롭 기능과 Firebase를 활용한 데이터 저장 기능을 구현했습니다.',tech:['JavaScript','HTML','SCSS','Firebase'],image:'join.png',imageAlt:'JOIN 칸반 보드',demo:'https://join-187.developerakademie.net/login.html',repo:'https://github.com/hanbit10/Join'}
    ] as Project[],
    skillGroups:[
      {name:'프론트엔드 및 웹',items:['Angular','React','Next.js','TypeScript','JavaScript','RxJS','HTML / CSS','Liquid']},
      {name:'백엔드 및 시스템 연동',items:['Python','Node.js','Express','REST APIs','GraphQL','Strapi','Firebase','MongoDB']},
      {name:'기업 시스템 및 개발 도구',items:['Odoo ERP','Shopify','Capacitor','Android Studio','Git','Docker','Postman','Figma']}
    ],
    educationTitle:'학력',academy:'Developer Akademie · 프론트엔드 개발 교육 (2024)',thesis:'전공 분야: 시스템 엔지니어링 및 소프트웨어 검증',
    languages:'한국어 (모국어) · 독일어 및 영어 (상급)',
    contactHeading:'함께 이야기 나눠요.',contactText:'개발 경험, 프로젝트 또는 기술적인 주제에 관해 언제든지 연락해 주세요.',
    email:'이메일 보내기',imprint:'법적 고지',privacy:'개인정보처리방침',back:'맨 위로',skip:'본문으로 이동'
  }
};

type ScenarioKey = 'price' | 'discount';

const integrationDetails = {
  de: {
    title: 'Odoo × Shopify: Preis- und Rabatt-Automatisierung',
    summary: 'Ich entwickle und erweitere Python-Module in Odoo, damit Preisänderungen und haltbarkeitsabhängige Rabatte über API-Schnittstellen im Shop abgebildet werden können.',
    diagram: 'Vereinfachte Architektur · Preis- und Bestandsdaten',
    source: 'Produkt-, Preis- und Bestandsdaten',
    rules: 'Preis- und MHD-Rabattlogik in Python',
    api: 'REST / GraphQL',
    apiText: 'Daten übertragen und abgleichen',
    destination: 'Aktuelle Produkt- und Preisangaben',
    example: 'So läuft die Automatisierung ab',
    price: 'Preisänderung', discount: 'MHD-Rabatt',
    sample: 'Illustratives Beispiel mit fiktiven Preisen; keine produktiven Unternehmensdaten.',
    previous: 'Vorher', next: 'Nachher', verification: 'Abgleich und Fehleranalyse',
    verificationText: 'Übertragene Werte prüfen, Abweichungen analysieren und Korrekturen in einer Staging-Umgebung testen.',
    contribution: 'Mein Beitrag', impact: 'Geschäftlicher Nutzen',
    contributionText: 'Odoo-Modulentwicklung, API-Integration, Fehleranalyse und Funktionstests in Git-, Docker- und Odoo.sh-Staging-Umgebungen.',
    impactText: 'Automatisierte Preis- und Rabattprozesse, weniger manuelle Nachpflege und konsistentere Produktdaten zwischen ERP und Onlineshop.',
    disclosure: 'Abstrahierte Darstellung des Projekts. Interner Quellcode, Endpunkte, Zugangsdaten und Unternehmenskennzahlen werden nicht veröffentlicht.',
    scenarios: {
      price: {before:'12,00 €',after:'10,00 €', steps:[
        {title:'Preis ändern',text:'Ein Produktpreis wird in Odoo angepasst.'},
        {title:'Daten aufbereiten',text:'Die Integrationslogik bereitet die relevanten Preis- und Produktdaten auf.'},
        {title:'Shop aktualisieren',text:'Die Änderung wird über die Schnittstelle an Shopify übertragen.'},
        {title:'Wert abgleichen',text:'Der Zielwert wird geprüft; Abweichungen werden untersucht.'}
      ]},
      discount:{before:'10,00 €',after:'8,00 €',steps:[
        {title:'Haltbarkeit berücksichtigen',text:'Das Produkt wird anhand seiner Haltbarkeitsinformationen bewertet.'},
        {title:'Rabatt berechnen',text:'Die Python-Logik berücksichtigt die hinterlegten Rabattregeln.'},
        {title:'Rabatt übertragen',text:'Der berechnete Preis wird über die Schnittstelle im Shop abgebildet.'},
        {title:'Ergebnis prüfen',text:'Preis- und Bestandsdaten werden auf Konsistenz geprüft.'}
      ]}
    }
  },
  en: {
    title: 'Odoo × Shopify: price and discount automation',
    summary: 'I develop and extend Python modules in Odoo so price changes and expiry-related discounts can be reflected in the online store through API integrations.',
    diagram: 'Simplified architecture · pricing and inventory data',
    source: 'Product, pricing and inventory data',
    rules: 'Python price and expiry-discount logic',
    api: 'REST / GraphQL',
    apiText: 'Transfer and reconcile data',
    destination: 'Up-to-date product and price information',
    example: 'How the automation works',
    price: 'Price change', discount: 'Expiry discount',
    sample: 'Illustrative example with fictional prices; no production business data.',
    previous: 'Before', next: 'After', verification: 'Reconciliation and error analysis',
    verificationText: 'Check transferred values, analyse discrepancies and test corrections in a staging environment.',
    contribution: 'My contribution', impact: 'Business value',
    contributionText: 'Odoo module development, API integration, error analysis and functional testing using Git, Docker and Odoo.sh staging environments.',
    impactText: 'Automated pricing and discount processes, less manual maintenance and more consistent product data across ERP and the online store.',
    disclosure: 'Abstracted project representation. Internal source code, endpoints, credentials and company metrics are not published.',
    scenarios: {
      price:{before:'€12.00',after:'€10.00',steps:[
        {title:'Change a price',text:'A product price is updated in Odoo.'},
        {title:'Prepare data',text:'Integration logic prepares the relevant price and product data.'},
        {title:'Update the store',text:'The change is transferred to Shopify through the API.'},
        {title:'Reconcile values',text:'The target value is checked and discrepancies are investigated.'}
      ]},
      discount:{before:'€10.00',after:'€8.00',steps:[
        {title:'Consider shelf life',text:'The product is evaluated using its shelf-life information.'},
        {title:'Calculate discount',text:'Python logic applies the configured discount rules.'},
        {title:'Transfer discount',text:'The calculated price is reflected in the shop through the API.'},
        {title:'Validate the result',text:'Price and inventory data are checked for consistency.'}
      ]}
    }
  },
  ko: {
    title: 'Odoo × Shopify: 가격 및 할인 자동화',
    summary: 'Odoo의 Python 모듈을 개발하고 개선하여 가격 변경과 소비기한 기반 할인이 API 연동을 통해 온라인 쇼핑몰에 반영되도록 합니다.',
    diagram: '시스템 구조 요약 · 가격 및 재고 데이터',
    source: '상품, 가격 및 재고 데이터',
    rules: 'Python 가격 및 소비기한 할인 로직',
    api: 'REST / GraphQL',
    apiText: '데이터 전송 및 대조',
    destination: '최신 상품 및 가격 정보',
    example: '자동화 프로세스',
    price: '가격 변경', discount: '소비기한 할인',
    sample: '이해를 돕기 위한 가상의 가격 예시이며, 실제 회사 데이터가 아닙니다.',
    previous: '변경 전', next: '변경 후', verification: '데이터 대조 및 오류 분석',
    verificationText: '전송된 값을 확인하고 불일치를 분석하며 스테이징 환경에서 수정 사항을 테스트합니다.',
    contribution: '나의 기여', impact: '비즈니스 가치',
    contributionText: 'Odoo 모듈 개발, API 연동, 오류 분석 및 Git, Docker, Odoo.sh 스테이징 환경을 활용한 기능 테스트.',
    impactText: '가격 및 할인 과정의 자동화, 반복적인 수동 작업 감소, ERP와 온라인 쇼핑몰 간 상품 데이터 일관성 개선.',
    disclosure: '프로젝트를 추상화한 구조입니다. 내부 소스 코드, API 엔드포인트, 인증 정보 및 회사 지표는 공개하지 않습니다.',
    scenarios: {
      price:{before:'€12.00',after:'€10.00',steps:[
        {title:'가격 변경',text:'Odoo에서 상품의 가격을 변경합니다.'},
        {title:'데이터 처리',text:'연동 로직에서 필요한 가격과 상품 데이터를 준비합니다.'},
        {title:'쇼핑몰 갱신',text:'API를 통해 Shopify에 변경 사항을 전달합니다.'},
        {title:'값 대조',text:'반영된 값을 확인하고 불일치가 있으면 분석합니다.'}
      ]},
      discount:{before:'€10.00',after:'€8.00',steps:[
        {title:'소비기한 확인',text:'상품의 소비기한 정보를 기반으로 대상을 판단합니다.'},
        {title:'할인 계산',text:'Python 로직에서 설정된 할인 규칙을 적용합니다.'},
        {title:'할인 반영',text:'계산된 가격을 API를 통해 쇼핑몰에 반영합니다.'},
        {title:'결과 검증',text:'가격 및 재고 데이터의 일관성을 확인합니다.'}
      ]}
    }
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
  scenario: ScenarioKey = 'price';
  get caseInfo() { return integrationDetails[this.language]; }
  get activeScenario() { return this.caseInfo.scenarios[this.scenario]; }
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
    this.setLanguage(this.translations.getLanguage());
  }
  get t() { return content[this.language]; }
  setLanguage(language: Language): void {
    this.language = language;
    this.translations.setLanguage(language);
    this.clearLight();
    this.updateProgress();
    document.title = 'Hanbit Chang – ' + this.t.role;
  }
  @HostListener('document:keydown.escape')
  closeMenu(): void { this.menuOpen = false; }
}
