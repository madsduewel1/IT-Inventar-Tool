import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, BookOpen, CircleHelp, ClipboardCheck, Cpu, DoorOpen, LifeBuoy,
  ScanLine, ShieldCheck, Tag, Printer, MessageSquareWarning, ArrowLeftRight, Wrench, Mail, Settings, Users, KeyRound
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const sections = [
  {
    id: 'dashboard',
    match: (path) => path === '/' || path.startsWith('/dashboard') || path.startsWith('/my-device'),
    title: 'Startseite',
    intro: 'Die Startseite gibt dir einen schnellen Überblick über deine Geräte, Ausleihen, Tickets und wichtige Kennzahlen.',
    actions: [
      {
        icon: BookOpen,
        title: 'Überblick verstehen',
        goal: 'Schnell sehen, was gerade wichtig ist.',
        steps: [
          'Oben siehst du Kennzahlen wie Geräte, verfügbare Geräte, Ausleihen oder offene Tickets.',
          'Darunter findest du deine zuletzt genutzten Geräte, aktive Ausleihen und offene Tickets.',
          'Klicke einen Eintrag an, um direkt zur Detailseite zu springen.'
        ]
      },
      {
        icon: LifeBuoy,
        title: 'Schnell zur richtigen Stelle',
        goal: 'Von der Startseite direkt arbeiten.',
        steps: [
          'Nutze die Karten/Links, um zu Geräten, Ausleihen oder Tickets zu wechseln.',
          'Wenn du etwas nicht findest, nutze die Suche in der jeweiligen Liste.',
          'Bei einem Problem kannst du über Tickets eine Meldung erstellen.'
        ]
      }
    ],
    tips: ['Die Startseite ist nur Überblick; Details bearbeitest du in den jeweiligen Modulen.', 'Wenn Zahlen unerwartet sind, prüfe Filter oder Berechtigungen im Zielmodul.']
  },
  {
    id: 'devices',
    match: (path) => path.startsWith('/devices'),
    title: 'Geräte',
    intro: 'Hier verwaltest du alle Inventargeräte: suchen, filtern, anlegen, bearbeiten, löschen, Etiketten drucken und QR/Barcode scannen.',
    actions: [
      {
        icon: Cpu,
        title: 'Gerät finden',
        goal: 'Ein bestimmtes Gerät schnell öffnen.',
        to: '/devices',
        steps: [
          'Nutze das Suchfeld für Inventarnummer, Hersteller, Modell, Seriennummer oder andere sichtbare Daten.',
          'Filtere bei Bedarf nach Status, Raum, Bereich oder weiteren Kriterien.',
          'Klicke auf ein Gerät, um die Detailseite mit allen Informationen zu öffnen.'
        ]
      },
      {
        icon: Tag,
        title: 'Neues Gerät anlegen',
        goal: 'Ein Gerät korrekt ins Inventar aufnehmen.',
        to: '/devices/new',
        steps: [
          'Klicke auf „Neu hinzufügen“.',
          'Pflichtfelder ausfüllen: mindestens Inventarnummer, Hersteller und Modell; weitere Felder je nach Prozess.',
          'Raum, Bereich, Kategorie, Status und Sichtbarkeit sinnvoll setzen.',
          'Speichern. Danach kannst du Etiketten drucken oder das Gerät direkt ausleihen/verwalten.'
        ]
      },
      {
        icon: Printer,
        title: 'Etikett drucken',
        goal: 'Barcode/QR-Etikett für ein oder mehrere Geräte erstellen.',
        to: '/devices',
        steps: [
          'Einzelgerät: Gerät öffnen und „Etikett drucken“ bzw. Druckoption nutzen.',
          'Mehrere Geräte: In der Liste Geräte auswählen und „Druckansicht“ öffnen.',
          'Im Browser-Druckdialog Drucker, Papierformat und „Hintergrundgrafiken“ prüfen.',
          'Erst Testdruck machen, wenn Etikettengröße oder Ränder neu sind.'
        ]
      },
      {
        icon: ScanLine,
        title: 'Label scannen',
        goal: 'Gerät per Barcode/QR sofort finden.',
        to: '/devices',
        steps: [
          'Auf „Label scannen“ klicken.',
          'Barcode-Scanner: Code scannen, das Feld erkennt die Eingabe automatisch.',
          'Kamera/Foto: QR-Code fotografieren oder Bild hochladen; bei schlechter Qualität Foto näher/schärfer aufnehmen.',
          'Nach erfolgreichem Scan wird das passende Gerät geöffnet.'
        ]
      },
      {
        icon: Wrench,
        title: 'Gerät bearbeiten oder löschen',
        goal: 'Bestand aktuell halten.',
        to: '/devices',
        steps: [
          'Gerät öffnen und „Bearbeiten“, um Daten wie Raum, Status, Beschreibung oder Zuordnung zu ändern.',
          'Speichern und prüfen, ob Status und Historie sinnvoll sind.',
          'Löschen nur bei wirklich entfernten/falsch angelegten Geräten verwenden. Mehrfachauswahl löscht über die Sammelaktion.'
        ]
      }
    ],
    tips: [
      'Inventarnummern müssen eindeutig sein.',
      'Status „Defekt/Eingeschränkt“ sollte zur tatsächlichen Nutzbarkeit passen.',
      'Bei Massenlöschung werden Geräte serverseitig nacheinander verarbeitet; fehlgeschlagene IDs werden übersprungen und gemeldet.'
    ]
  },
  {
    id: 'device-detail',
    match: (path) => /^\/devices\/[^/]+/.test(path) && !path.endsWith('/edit'),
    title: 'Gerätedetail',
    intro: 'Die Detailseite zeigt alle Informationen zu einem Gerät: Stammdaten, Status, Raum, Historie, Tickets, Ausleihe und Aktionen.',
    actions: [
      {
        icon: BookOpen,
        title: 'Geräteinfos prüfen',
        goal: 'Alle relevanten Daten zum Gerät verstehen.',
        steps: [
          'Prüfe oben Name/Inventarnummer, Status und wichtigste Kennzeichen.',
          'Stammdaten: Hersteller, Modell, Seriennummer, Kategorie, Raum, Bereich, Beschreibung.',
          'Historie/Verknüpfungen zeigen, was mit dem Gerät passiert ist (z. B. Ausleihe, Ticket, Änderungen).'
        ]
      },
      {
        icon: ArrowLeftRight,
        title: 'Aktionen ausführen',
        goal: 'Gerät direkt aus dem Detail bearbeiten.',
        steps: [
          'Je nach Berechtigung kannst du bearbeiten, ausleihen, Ticket erstellen oder Etikett drucken.',
          'Vor Statusänderungen prüfen, ob das Gerät wirklich verfügbar/defekt/eingeschränkt ist.',
          'Nach Änderungen kontrollieren, ob das Gerät in Listen und Filtern korrekt erscheint.'
        ]
      }
    ],
    tips: ['Wenn ein Gerät nicht ausleihbar ist, prüfe Status, Leihbarkeit und aktive Ausleihe.', 'Bei fehlenden Aktionen fehlen meist Rechte oder das Gerät hat einen blockierenden Status.']
  },
  {
    id: 'rooms',
    match: (path) => path.startsWith('/rooms'),
    title: 'Räume',
    intro: 'Räume strukturieren den Standort deiner Geräte. Du kannst Räume anlegen, bearbeiten, löschen und die Geräte im Raum sehen.',
    actions: [
      {
        icon: DoorOpen,
        title: 'Raum anlegen oder bearbeiten',
        goal: 'Standorte sauber pflegen.',
        to: '/rooms',
        steps: [
          '„Raum anlegen“ öffnet das Formular für Name, Gebäude und Beschreibung.',
          'Namen eindeutig vergeben, z. B. „R204“ statt nur „Computerraum“.',
          'Bei Änderungen „Bearbeiten“ nutzen; betroffene Geräte bleiben dem Raum zugeordnet.'
        ]
      },
      {
        icon: Cpu,
        title: 'Geräte im Raum prüfen',
        goal: 'Bestand pro Standort sehen.',
        to: '/rooms',
        steps: [
          'Öffne einen Raum, um zugehörige Geräte zu sehen.',
          'Prüfe, ob Geräte dem richtigen Raum zugeordnet sind.',
          'Fehlzuordnungen über Gerät bearbeiten korrigieren.'
        ]
      }
    ],
    tips: ['Räume vor Massenimporten anlegen, damit Geräte direkt zugeordnet werden können.', 'Beim Löschen beachten: Gerätezuordnungen können betroffen sein.']
  },
  {
    id: 'loans',
    match: (path) => path.startsWith('/loans'),
    title: 'Ausleihe',
    intro: 'Hier verwaltest du Ausleihanfragen, aktive Ausleihen, Rückgaben, Verlängerungen und Bescheinigungen.',
    actions: [
      {
        icon: ArrowLeftRight,
        title: 'Ausleihe anfragen',
        goal: 'Gerät für einen Zeitraum reservieren/anfragen.',
        to: '/loans/request',
        steps: [
          'Gerät/Bereich und Zeitraum auswählen.',
          'Grund und ggf. Kontaktdaten angeben.',
          'Anfrage absenden und Status unter „Meine Ausleihen“ verfolgen.'
        ]
      },
      {
        icon: ClipboardCheck,
        title: 'Ausleihe verwalten',
        goal: 'Anfragen prüfen, ausgeben, zurücknehmen.',
        to: '/loans',
        steps: [
          'Offene Anfragen prüfen: Gerät verfügbar, Zeitraum plausibel, Person berechtigt.',
          'Ausleihe freigeben/ausgeben oder ablehnen.',
          'Bei Rückgabe Status aktualisieren; bei Bedarf Bescheinigung drucken.'
        ]
      }
    ],
    tips: ['Nur verfügbare und ausleihbare Geräte können normal ausgeliehen werden.', 'Überfällige Ausleihen regelmäßig prüfen, um Bestand zu schützen.']
  },
  {
    id: 'issues',
    match: (path) => path.startsWith('/issues') || path.startsWith('/email-support'),
    title: 'Tickets & Fehler',
    intro: 'Tickets erfassen Probleme, Anfragen oder Schäden. Du kannst melden, antworten, Status setzen und den Verlauf nachvollziehen.',
    actions: [
      {
        icon: MessageSquareWarning,
        title: 'Ticket erstellen',
        goal: 'Problem verständlich melden.',
        to: '/issues/new',
        steps: [
          'Betroffenes Gerät oder Bereich auswählen.',
          'Titel kurz und konkret formulieren, z. B. „Beamer zeigt kein Bild“.',
          'Beschreibung mit Schritten, Fehlerbild und Dringlichkeit ergänzen.',
          'Fotos/Anhänge hinzufügen, wenn sie beim Verstehen helfen.'
        ]
      },
      {
        icon: Wrench,
        title: 'Ticket bearbeiten',
        goal: 'Status und Kommunikation sauber halten.',
        to: '/issues',
        steps: [
          'Ticket öffnen und Verlauf lesen, bevor du antwortest.',
          'Status passend setzen: offen, in Bearbeitung, wartet, erledigt.',
          'Antworten im Verlauf dokumentieren; bei E-Mail-Antwort wird der Empfänger korrekt angesprochen.'
        ]
      }
    ],
    tips: ['Ein gutes Ticket spart Rückfragen: Was, wo, wann, wer, wie oft.', 'Bei Geräteproblemen Inventarnummer oder Raum angeben.']
  },
  {
    id: 'updates',
    match: (path) => path.startsWith('/updates'),
    title: 'Geräte-Updates',
    intro: 'Dokumentiere Update-Durchläufe, damit nachvollziehbar ist, welche Geräte aktualisiert wurden und wo Probleme auftraten.',
    actions: [
      {
        icon: ClipboardCheck,
        title: 'Update-Lauf anlegen',
        goal: 'Durchgeführte Updates dokumentieren.',
        to: '/updates',
        steps: [
          'Neuen Lauf erstellen und betroffene Geräte/Räume auswählen.',
          'Status pro Gerät erfassen: erfolgreich, fehlgeschlagen oder ausstehend.',
          'Bei Fehlern Ursache/Notiz hinterlegen.'
        ]
      }
    ],
    tips: ['Dokumentation direkt nach dem Update machen, solange Details frisch sind.', 'Fehlgeschlagene Updates können als Ticket nachverfolgt werden.']
  },
  {
    id: 'admin',
    match: (path) => path.startsWith('/admin'),
    title: 'Administration',
    intro: 'Der Admin-Bereich steuert Benutzer, Rechte, Einstellungen, Mail, SSO und Systemfunktionen. Änderungen wirken oft systemweit.',
    actions: [
      {
        icon: Users,
        title: 'Benutzer und Rechte',
        goal: 'Zugriffe korrekt vergeben.',
        to: '/admin/users',
        steps: [
          'Benutzer anlegen oder bearbeiten und Rolle prüfen.',
          'Nur notwendige Rechte vergeben (Least Privilege).',
          'Nach Änderungen mit betroffener Rolle testen.'
        ]
      },
      {
        icon: Settings,
        title: 'Einstellungen prüfen',
        goal: 'Systemverhalten und Organisation konfigurieren.',
        to: '/admin/settings',
        steps: [
          'Organisationsdaten, Logo und relevante Einstellungen prüfen.',
          'Änderungen einzeln speichern und Wirkung testen.',
          'Bei sicherheitsrelevanten Einstellungen Änderungen dokumentieren.'
        ]
      },
      {
        icon: KeyRound,
        title: 'SSO/Mail/System',
        goal: 'Integrationen zuverlässig betreiben.',
        to: '/admin/settings',
        steps: [
          'SSO: Anbieter, Redirects, Gruppen und Testlogin prüfen.',
          'Mail: SMTP/IMAP testen, Absender und Vorlagen prüfen.',
          'System/Updates: nur mit Backup und Wartungsfenster durchführen.'
        ]
      }
    ],
    tips: ['Admin-Änderungen können alle Nutzer betreffen.', 'Vor größeren Änderungen Backup/Restore-Weg kennen.']
  },
  {
    id: 'login',
    match: (path) => path.startsWith('/login') || path.startsWith('/setup'),
    title: 'Anmeldung & Einrichtung',
    intro: 'Hier meldest du dich an oder richtest das System erstmalig ein.',
    actions: [
      {
        icon: ShieldCheck,
        title: 'Anmelden',
        goal: 'Sicher ins System kommen.',
        steps: [
          'Benutzername/E-Mail und Passwort eingeben oder SSO nutzen, falls aktiviert.',
          'Bei Fehlern Meldung prüfen: Zugangsdaten, gesperrter Account oder SSO-Konfiguration.',
          'Nach Login wirst du zur Startseite oder zur angeforderten Seite weitergeleitet.'
        ]
      }
    ],
    tips: ['Passwörter nicht teilen; bei Verdacht Passwort ändern lassen.', 'Wenn SSO erwartet wird, nicht auf lokales Passwort verlassen.']
  }
];

const fallback = {
  id: 'fallback',
  match: () => true,
  title: 'Hilfe',
  intro: 'Diese Seite erklärt die aktuell geöffnete Ansicht. Nutze die Schritte unten als Orientierung.',
  actions: [
    {
      icon: CircleHelp,
      title: 'Seite verstehen',
      goal: 'Schnell herausfinden, was du hier tun kannst.',
      steps: [
        'Prüfe Überschrift und sichtbare Schaltflächen der Seite.',
        'Suche nach Listenfiltern, Detail-Links und Aktionsbuttons.',
        'Bei unklaren Begriffen im Admin- oder Ticketbereich die zuständige Person fragen.'
      ]
    }
  ],
  tips: ['Wenn eine Aktion fehlt, kann das an deinen Rechten liegen.']
};

function getSection(path) {
  return sections.find((section) => section.match(path)) || fallback;
}

export default function Help() {
  const location = useLocation();
  const { user } = useAuth();
  const from = (location.state?.from && String(location.state.from)) || '/dashboard';
  const section = useMemo(() => getSection(from), [from]);
  const isStaff = ['STAFF', 'ADMIN'].includes(user?.effectiveRole || user?.role)
    || (user?.effectivePermissions || []).includes('ADMIN');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <Link to={from} className="btn-secondary" title="Zurück">
          <ArrowLeft size={16} />
          Zurück
        </Link>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-main">Hilfe: {section.title}</h1>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
            <CircleHelp size={14} />
            Seitenbezogene Hilfe für <span className="font-semibold text-main">{from}</span>
          </p>
        </div>
      </div>

      <section className="card p-5">
        <p className="text-sm leading-6 text-on-surface-variant">{section.intro}</p>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {section.actions.map((action) => (
          <TaskCard key={action.title} action={action} />
        ))}
      </div>

      <section className="card p-6">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-main">
          <BookOpen size={17} />
          Hinweise zu dieser Seite
        </div>
        <ul className="space-y-3 text-sm leading-6 text-on-surface-variant">
          {section.tips.map((tip) => <Tip key={tip}>{tip}</Tip>)}
        </ul>
      </section>

      {isStaff && section.id === 'admin' && (
        <section className="card p-5 text-sm text-on-surface-variant">
          <div className="mb-2 flex items-center gap-2 font-semibold text-main"><ShieldCheck size={16} />Admin-Hinweis</div>
          Teste kritische Änderungen zuerst mit einem Testkonto oder außerhalb der Hauptnutzungszeit.
        </section>
      )}

      <p className="pb-2 text-center text-xs text-outline">
        Hilfe ist bewusst nur für die geöffnete Seite. Öffne Hilfe aus einem anderen Modul, um dessen Anleitung zu sehen.
      </p>
    </div>
  );
}

function TaskCard({ action }) {
  const Icon = action.icon;
  return (
    <section className="card flex flex-col p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
          <Icon size={19} />
        </div>
        <div className="min-w-0">
          <h2 className="text-base font-bold text-main">{action.title}</h2>
          <p className="mt-0.5 text-sm leading-6 text-muted">{action.goal}</p>
        </div>
      </div>

      <ol className="mt-4 flex-1 space-y-2.5">
        {action.steps.map((step, index) => (
          <li key={step} className="flex gap-3 text-sm leading-6 text-on-surface-variant">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-container-high text-[11px] font-bold text-on-surface-variant">
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      {action.to && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Link className="btn-secondary min-h-11 sm:min-h-9 text-xs" to={action.to}>
            <Tag size={14} />Direkt öffnen
          </Link>
        </div>
      )}
    </section>
  );
}

function Tip({ children }) {
  return (
    <li className="flex gap-3">
      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
      <span>{children}</span>
    </li>
  );
}