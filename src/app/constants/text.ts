const texts = {
  en: {
    header: {
      nav1: 'About me',
      nav2: 'Skills',
      nav3: 'Portfolio',
      nav4: 'Contact',
    },
    profile: {
      button: "Let's talk!",
      scroll: 'Scroll down',
    },
    about: {
      title: 'About Me',
      text1:
        'I am a frontend developer based in Cologne, with a degree in Informatics from RWTH Aachen University and a completed bootcamp from Developer Akademie. I thrive in frontend development, focusing on creating intuitive and engaging user interfaces. I am passionate about continuous learning and staying updated with the latest industry trends.',
      text2:
        'I create innovative and user-friendly web solutions. My designs are both functional and engaging, ensuring efficiency and appeal.',
      text3:
        'I use fundamental technologies like HTML, CSS, and JavaScript for the web development.',
    },
    skills: {
      title: 'My Skills',
      text1:
        'I have gained experience in building projects with various front end technologies and concepts.',
      button1: 'Get in touch',
    },
    portfolio: {
      title: 'Portfolio',
      text1:
        'Explore a selection of my work here - Interact with projects to see my skills in action.',
      button1: 'Live test',
      button2: 'Github',
      portfolio1: {
        title: 'Join',
        skills: 'Angular | TypeScript | HTML | CSS | Firebase',
        text: 'Task manager inspired by the Kanban System. Create and organize tasks using drag and drop functions, assign users and categories.',
      },
      portfolio2: {
        title: 'El Polo Loco',
        skills: 'JavaScript | HTML | CSS',
        text: 'Jump and Run Game with object-oriented approach. Help Pepe find coins and throw Tabasco bottles to fight against the crazy chicken.',
      },
      portfolio3: {
        title: 'DaBubble',
        skills: 'Angular | Firebase',
        text: 'Real-time chat platform (similar to Slack) with channel-based communication and direct messaging, including the implementation of an API for managing messages and user profiles.',
      },
      portfolio4: {
        title: 'Pokédex',
        skills: 'JavaScript | HTML | CSS | API',
        text: 'Based on the PokéAPI a simple library that provides and catalogues pokemon information.',
      },
      portfolio5: {
        title: 'Everycent',
        skills: 'Angular | TypeScript | HTML | CSS | MongoDB',
        text: 'E-commerce platform built on the MEAN stack, featuring CRUD functionality for listing registration and management.',
      },
    },
    contact: {
      title: 'Contact',
      subtitle: 'Got a problem to solve?',
      text1:
        'Contact me through this form, I am interested in hearing from you, knowing your ideas, and contributing to your projects with my work.',
      text2: 'Need a Frontend developer? Contact me!',
      name: 'Your name',
      email: 'Your email',
      message: 'Your message',
      send: 'Send message',
      contact: 'Contact',
      privacy1: "I've read the",
      privacy2: 'privacy policy',
      privacy3: 'and agree to the processing of my data as outlined',
      input1: 'Username is required',
      input2: 'Email is required',
      input3: 'Provide a valid email address',
      input4: 'Message is required',
      input5: 'Please accept the privacy policy',
    },
    footer: {
      imprint: 'Imprint',
    },
    imprint: {
      title: 'Imprint',
      info: ['Hanbit Chang', 'Alexianergraben', '40', '52062 Aachen'],
      contact: ['Contact', 'Phone: 015774128843', 'Email: chanbit10@gmail.com'],
      quelle: ['Source:', 'https://www.e-recht24.de/impressum-generator.html'],
    },
  },
  de: {
    header: {
      nav1: 'Über mich',
      nav2: 'Skills',
      nav3: 'Portfolio',
      nav4: 'Kontakt',
    },
    profile: {
      button: 'Lass uns reden!',
      scroll: 'Nach unten scrollen',
    },
    about: {
      title: 'Über mich',
      text1:
        'Ich bin ein Frontend-Entwickler aus Köln mit einem Abschluss in Informatik der RWTH Aachen und einem abgeschlossenen Bootcamp von der Developer Akademie. Ich blühe in der Welt der Frontend-Entwicklung auf und konzentriere mich auf die Erstellung intuitiver und ansprechender Benutzeroberflächen. Ich bin leidenschaftlich daran interessiert, kontinuierlich zu lernen und mich über die neuesten Branchentrends auf dem Laufenden zu halten.',
      text2:
        'Ich erstelle innovative und benutzerfreundliche Weblösungen. Meine Designs sind sowohl funktional als auch ansprechend und sorgen für Effizienz und Attraktivität.',
      text3:
        'Ich verwende grundlegende Technologien wie HTML, CSS und JavaScript für die Webentwicklung.',
    },
    skills: {
      title: 'Meine Skills',
      text1:
        'Ich habe Erfahrung im Aufbau von Projekten mit verschiedenen Frontend-Technologien und Konzepten gesammelt.',
      button1: 'Kontakt aufnehmen',
    },
    portfolio: {
      title: 'Portfolio',
      text1:
        'Entdecken Sie hier eine Auswahl meiner Arbeiten - Interagieren Sie mit Projekten, um meine Fähigkeiten in Aktion zu sehen.',
      button1: 'Live Test',
      button2: 'Github',
      portfolio1: {
        title: 'Join',
        skills: 'Angular | TypeScript | HTML | CSS | Firebase',
        text: 'Task-Manager inspiriert vom Kanban-System. Erstellen und organisieren Sie Aufgaben mit Drag-and-Drop-Funktionen, weisen Sie Benutzer und Kategorien zu.',
      },
      portfolio2: {
        title: 'El Polo Loco',
        skills: 'JavaScript | HTML | CSS',
        text: 'Jump and Run-Spiel mit objektorientiertem Ansatz. Helfen Sie Pepe, Münzen zu finden und Tabasco-Flaschen zu werfen, um gegen das verrückte Huhn zu kämpfen.',
      },
      portfolio3: {
        title: 'DaBubble',
        skills: 'Angular | Firebase',
        text: 'Echtzeit-Chat-Plattform (ähnlich Slack) mit Channel-Logik und Direktnachrichten sowie Implementierung einer API zur Verwaltung von Nachrichten und Benutzerprofilen.',
      },
      portfolio4: {
        title: 'Pokédex',
        skills: 'JavaScript | HTML | CSS | API',
        text: 'Basierend auf der PokéAPI, eine einfache Bibliothek, die Pokémon-Informationen bereitstellt und katalogisiert.',
      },
      portfolio5: {
        title: 'Everycent',
        skills: 'Angular | Typescript | HTML | CSS | MongoDB',
        text: 'E-Commerce-Plattform auf Basis des MEAN-Stacks mit einer CRUD-Funktionalität zur Registrierung und Bearbeitung von Inseraten.',
      },
    },
    contact: {
      title: 'Kontakt',
      subtitle: 'Haben Sie ein Problem zu lösen?',
      text1:
        'Kontaktieren Sie mich über dieses Formular, ich bin daran interessiert, von Ihnen zu hören, Ihre Ideen zu erfahren und mit meiner Arbeit zu Ihren Projekten beizutragen.',
      text2: 'Benötigen Sie einen Frontend-Entwickler? Kontaktieren Sie mich!',
      name: 'Ihr Name',
      email: 'Ihre E-Mail',
      message: 'Ihre Nachricht',
      send: 'Nachricht senden',
      contact: 'Kontakt',
      privacy1: 'Ich habe die',
      privacy2: 'Datenschutzerklärung',
      privacy3:
        'gelesen und stimme der Verarbeitung meiner Daten wie beschrieben zu',
      input1: 'Name ist erforderlich',
      input2: 'E-Mail ist erforderlich',
      input3: 'Bitte geben Sie eine gültige E-Mail-Adresse an',
      input4: 'Nachricht ist erforderlich',
      input5: 'Bitte akzeptieren Sie die Datenschutzrichtlinie',
    },
    footer: {
      imprint: 'Impressum',
    },
    imprint: {
      title: 'Impressum',
      info: ['Hanbit Chang', 'Alexianergraben', '40', '52062 Aachen'],
      contact: [
        'Kontakt',
        'Telefon: 015774128843',
        'E-Mail: chanbit10@gmail.com',
      ],
      quelle: ['Quelle:', 'https://www.e-recht24.de/impressum-generator.html'],
    },
  },
  ko: {
    header: {nav1: '실무 경험', nav2: '기술 역량', nav3: '프로젝트', nav4: '연락처'},
    footer: {imprint: '법적 고지'},
    imprint: {
      title: '법적 고지 (Impressum)',
      contact: ['연락처', '전화: 015774128843'],
      quelle: ['출처:', 'https://www.e-recht24.de/impressum-generator.html'],
    },
  },
};

export { texts };
