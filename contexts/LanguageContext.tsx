'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'en' | 'de';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.experience': 'experience',
    'nav.projects': 'projects',
    'nav.stack': 'stack',
    'nav.education': 'education',
    'nav.contact': 'contact',

    // Hero
    'hero.label': 'Software Developer — Bremen, DE',
    'hero.line1': 'Guirauld Tayon.',
    'hero.line2': 'C++ for rail inspection.',
    'hero.line3': 'TypeScript for everything else.',
    'hero.text': 'I work on optical inspection software at BvSys and build small, useful web apps that I deploy on my own infrastructure.',
    'hero.contact': 'Contact',
    'hero.cv': 'Download CV',

    // Section labels
    'section.now': '// now',
    'section.experience': '// experience',
    'section.projects': '// projects',
    'section.building': '// currently building',
    'section.moreProjects': '// more projects',
    'section.stack': '// stack',
    'section.education': '// education',
    'section.languages': '// languages',
    'section.contact': '// contact',

    'now.text': 'Software developer on optical rail inspection systems — C++ / Qt modules built and tested on Linux (gcc, Jenkins) and Windows.',

    // Experience
    'exp1.title': 'Software Developer',
    'exp1.company': 'BvSys Bildverarbeitungssysteme GmbH',
    'exp1.period': '07/2026 — present',
    'exp1.location': 'Bremen',
    'exp1.point1': 'Development of C++ / Qt modules for optical rail inspection systems.',
    'exp1.point2': 'Cross-platform builds and tests on Linux (gcc, Jenkins CI) and Windows.',
    'exp1.point3': 'Replacing a legacy .NET reporting pipeline with a native C++ report generator.',
    'exp1.point4': 'Installer packaging, logging and data-export tooling for onboard systems.',

    'exp2.title': 'Working Student IT Operations',
    'exp2.company': 'Standard Life',
    'exp2.period': '01/2023 — 06/2026',
    'exp2.location': 'Frankfurt am Main',
    'exp2.point1': 'First and second level support in a Windows client environment.',
    'exp2.point2': 'Analysis and resolution of hardware and software issues, on site and remote.',
    'exp2.point3': 'Installation and configuration of workstations and peripherals.',
    'exp2.point4': 'Reports and statistics with MS Excel and MS Access; ticket-based user support.',

    // Projects
    'project.live': 'Live',
    'project.code': 'Code',
    'project.wip': 'in progress',

    'utg.title': 'United to Grow',
    'utg.description': 'Mobile and web app for running a association : members and roles, contribution cycles, loans, sanctions, votes and meetings. My largest project so far, built for a real association and designed to serve other groups later.',
    'utg.point1': 'Lead developer: architecture, backend and app structure, release management.',
    'utg.point2': 'Role-based dashboards (president, secretary, treasurer, censor …) with one shared base for all members.',
    'utg.point3': 'Contribution cycles, loans with penalties, sanctions, votes, calendar and notifications.',
    'utg.point4': 'Team workflow on GitHub: develop branch with full CI, release branch for published versions.',

    'minihrwork.title': 'MiniHRWork',
    'minihrwork.description': 'Time tracking web app: work sessions, breaks, target vs. actual hours and monthly overtime reports. Built to replace my own manual hour calculations.',

    'fixkosten.title': 'Fixkosten',
    'fixkosten.description': 'Manager for monthly fixed costs: payment tracking, e-mail reminders and CSV import from bank statements.',

    'cppdemos.title': 'C++ demos in the browser',
    'cppdemos.description': 'Four C++ projects compiled to WebAssembly and playable online: an animated OpenGL robot, multitouch gesture recognition, OpenCV image processing and a Qt navigation system with Dijkstra routing.',

    'thesis.title': 'AI test-case generator',
    'thesis.description': 'Bachelor thesis prototype that turns written software requirements into structured test cases using RAG, embeddings and GPT-4o.',

    'nhie.title': 'Never Have I Ever',
    'nhie.description': 'Real-time multiplayer party game with user accounts, playlists, question management and game rooms.',

    'events.title': 'Events platform',
    'events.description': 'Event and participant management with a REST API and a React frontend.',

    'quiz.title': 'Quiz Challenge',
    'quiz.description': 'Full-stack quiz app built as a coding challenge.',

    'we3ve.title': 'We3ve',
    'we3ve.description': 'Electromobility mobile app — led the testing team and built Maestro UI automation for Flutter.',

    // Education
    'edu1.degree': 'B.Sc. Computer Science (Allgemeine Informatik)',
    'edu1.school': 'Hochschule Darmstadt',
    'edu1.period': '10/2020 — 06/2025',
    'edu1.detail': 'Thesis: AI-driven automation of software testing (LLM, RAG).',

    'edu2.degree': 'Software Engineering',
    'edu2.school': 'National University of Life and Environmental Sciences of Ukraine',
    'edu2.period': '10/2018 — 07/2019',
    'edu2.detail': 'Kyiv, Ukraine',

    // Languages
    'lang.french': 'French',
    'lang.french.level': 'Native',
    'lang.german': 'German',
    'lang.german.level': 'Fluent — professional use',
    'lang.english': 'English',
    'lang.english.level': 'Professional working proficiency',
    'lang.ukrainian': 'Ukrainian',
    'lang.ukrainian.level': 'Basic',

    // Contact
    'contact.title': 'Let’s talk.',
    'contact.text': 'Open to interesting projects and conversations about C++, image processing and web development.',
  },
  de: {
    // Navigation
    'nav.experience': 'erfahrung',
    'nav.projects': 'projekte',
    'nav.stack': 'stack',
    'nav.education': 'ausbildung',
    'nav.contact': 'kontakt',

    // Hero
    'hero.label': 'Softwareentwickler — Bremen',
    'hero.line1': 'Guirauld Tayon.',
    'hero.line2': 'C++ für Schieneninspektion.',
    'hero.line3': 'TypeScript für alles andere.',
    'hero.text': 'Ich entwickle Software für optische Inspektionssysteme bei BvSys und baue kleine, nützliche Web-Apps, die ich auf meiner eigenen Infrastruktur betreibe.',
    'hero.contact': 'Kontakt',
    'hero.cv': 'Lebenslauf herunterladen',

    // Section labels
    'section.now': '// aktuell',
    'section.experience': '// erfahrung',
    'section.projects': '// projekte',
    'section.building': '// aktuell in arbeit',
    'section.moreProjects': '// weitere projekte',
    'section.stack': '// stack',
    'section.education': '// ausbildung',
    'section.languages': '// sprachen',
    'section.contact': '// kontakt',

    'now.text': 'Softwareentwickler für optische Schieneninspektionssysteme — C++/Qt-Module, gebaut und getestet unter Linux (gcc, Jenkins) und Windows.',

    // Experience
    'exp1.title': 'Softwareentwickler',
    'exp1.company': 'BvSys Bildverarbeitungssysteme GmbH',
    'exp1.period': '07/2026 — heute',
    'exp1.location': 'Bremen',
    'exp1.point1': 'Entwicklung von C++/Qt-Modulen für optische Schieneninspektionssysteme.',
    'exp1.point2': 'Plattformübergreifende Builds und Tests unter Linux (gcc, Jenkins CI) und Windows.',
    'exp1.point3': 'Ablösung einer .NET-Reporting-Pipeline durch einen nativen C++-Reportgenerator.',
    'exp1.point4': 'Installer-Paketierung, Logging und Datenexport für Onboard-Systeme.',

    'exp2.title': 'Werkstudent IT Operations',
    'exp2.company': 'Standard Life',
    'exp2.period': '01/2023 — 06/2026',
    'exp2.location': 'Frankfurt am Main',
    'exp2.point1': 'First- und Second-Level-Support in einer Windows-Client-Umgebung.',
    'exp2.point2': 'Analyse und Behebung von Hard- und Softwareproblemen, vor Ort und remote.',
    'exp2.point3': 'Installation und Konfiguration von Arbeitsplätzen und Peripheriegeräten.',
    'exp2.point4': 'Berichte und Statistiken mit MS Excel und MS Access; Anwendersupport über ein Ticketsystem.',

    // Projects
    'project.live': 'Live',
    'project.code': 'Code',
    'project.wip': 'in Arbeit',

    'utg.title': 'United to Grow',
    'utg.description': 'Mobile- und Web-App zur Verwaltung einer Gemeinschaft : Mitglieder und Rollen, Beitragszyklen, Darlehen, Sanktionen, Abstimmungen und Treffen. Mein bisher größtes Projekt – für einen echten Verein gebaut und darauf ausgelegt, später auch anderen Gruppen zu dienen.',
    'utg.point1': 'Lead Developer: Architektur, Backend und App-Struktur, Release-Management.',
    'utg.point2': 'Rollenbasierte Dashboards (Präsident, Sekretär, Schatzmeister, Zensor …) mit gemeinsamer Basis für alle Mitglieder.',
    'utg.point3': 'Beitragszyklen, Darlehen mit Strafgebühren, Sanktionen, Abstimmungen, Kalender und Benachrichtigungen.',
    'utg.point4': 'Team-Workflow auf GitHub: develop-Branch mit voller CI, release-Branch für veröffentlichte Versionen.',

    'minihrwork.title': 'MiniHRWork',
    'minihrwork.description': 'Web-App zur Zeiterfassung: Arbeitszeiten, Pausen, Soll/Ist-Vergleich und monatliche Überstundenberichte. Entstanden, um meine manuelle Stundenberechnung abzulösen.',

    'fixkosten.title': 'Fixkosten',
    'fixkosten.description': 'Verwaltung monatlicher Fixkosten: Zahlungsverfolgung, E-Mail-Erinnerungen und CSV-Import von Kontoauszügen.',

    'cppdemos.title': 'C++-Demos im Browser',
    'cppdemos.description': 'Vier C++-Projekte, nach WebAssembly kompiliert und online ausprobierbar: animierter OpenGL-Roboter, Multitouch-Gestenerkennung, Bildverarbeitung mit OpenCV und ein Qt-Navigationssystem mit Dijkstra-Routing.',

    'thesis.title': 'KI-Testfallgenerator',
    'thesis.description': 'Prototyp aus der Bachelorarbeit, der aus textuellen Softwareanforderungen strukturierte Testfälle erzeugt – mit RAG, Embeddings und GPT-4o.',

    'nhie.title': 'Never Have I Ever',
    'nhie.description': 'Echtzeit-Multiplayer-Partyspiel mit Benutzerkonten, Playlists, Fragenverwaltung und Spielräumen.',

    'events.title': 'Event-Plattform',
    'events.description': 'Verwaltung von Events und Teilnehmern mit REST-API und React-Frontend.',

    'quiz.title': 'Quiz Challenge',
    'quiz.description': 'Full-Stack-Quiz-App, entstanden als Coding-Challenge.',

    'we3ve.title': 'We3ve',
    'we3ve.description': 'Mobile App für Elektromobilität – Leitung des Testteams und Maestro-UI-Automatisierung für Flutter.',

    // Education
    'edu1.degree': 'B.Sc. Allgemeine Informatik',
    'edu1.school': 'Hochschule Darmstadt',
    'edu1.period': '10/2020 — 06/2025',
    'edu1.detail': 'Bachelorarbeit: KI-gestützte Automatisierung von Softwaretests (LLM, RAG).',

    'edu2.degree': 'Software Engineering',
    'edu2.school': 'National University of Life and Environmental Sciences of Ukraine',
    'edu2.period': '10/2018 — 07/2019',
    'edu2.detail': 'Kyjiw, Ukraine',

    // Languages
    'lang.french': 'Französisch',
    'lang.french.level': 'Muttersprache',
    'lang.german': 'Deutsch',
    'lang.german.level': 'Fließend – beruflich',
    'lang.english': 'Englisch',
    'lang.english.level': 'Verhandlungssicher im Beruf',
    'lang.ukrainian': 'Ukrainisch',
    'lang.ukrainian.level': 'Grundkenntnisse',

    // Contact
    'contact.title': 'Lass uns reden.',
    'contact.text': 'Offen für spannende Projekte und Gespräche über C++, Bildverarbeitung und Webentwicklung.',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  // Restore the last chosen language
  useEffect(() => {
    const saved = localStorage.getItem('language');
    if (saved === 'en' || saved === 'de') {
      setLanguageState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[Language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
