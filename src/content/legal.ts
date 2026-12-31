export type LegalSection = {
  h: string
  p: string[]
}

export type LegalPage = {
  eyebrow: string
  title: string
  lead: string
  sections: LegalSection[]
}

export const legal: Record<"imprint" | "privacy", LegalPage> = {
    imprint: {
      eyebrow: 'Rechtliches',
      title: 'Impressum',
      lead: 'Angaben gemäß § 5 DDG.',
      sections: [
        {
          h: 'Anbieter',
          p: [
            'Michél Meier\nM³ Performance\nDeutschland',
            'Eine ladungsfähige Anschrift wird auf Anfrage über die genannten Kontaktwege mitgeteilt.',
          ],
        },
        {
          h: 'Kontakt',
          p: [
            'Telefon: +49 176 99016640\nWhatsApp: +49 176 99016640\nInstagram: @michelmeiermoves',
          ],
        },
        {
          h: 'Verantwortlich für den Inhalt',
          p: ['Michél Meier, M³ Performance'],
        },
        {
          h: 'EU-Streitschlichtung',
          p: [
            'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr',
            'Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
          ],
        },
        {
          h: 'Haftung für Inhalte',
          p: [
            'Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.',
            'Eine Haftung hierfür ist erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden entsprechender Rechtsverletzungen entfernen wir diese Inhalte umgehend.',
          ],
        },
        {
          h: 'Haftung für Links',
          p: [
            'Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für diese fremden Inhalte übernehmen wir keine Gewähr. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.',
          ],
        },
      ],
    },
    privacy: {
      eyebrow: 'Rechtliches',
      title: 'Datenschutz',
      lead: 'Diese Erklärung beschreibt, welche Daten beim Besuch dieser M³ Website verarbeitet werden — und welche nicht.',
      sections: [
        {
          h: 'Verantwortlicher',
          p: [
            'Michél Meier, M³ Performance, Deutschland.\nTelefon: +49 176 99016640\nAnfragen zum Datenschutz über WhatsApp oder Telefon.',
          ],
        },
        {
          h: 'Welche Daten wir verarbeiten',
          p: [
            'Diese Website bietet ein Anfrageformular, aber kein Newsletter-Abo und kein eigenes Nutzerkonto. Für eine Anfrage verarbeiten wir Name, E-Mail-Adresse, optional Telefon, Anliegen und den gewählten Einstieg. Die Angaben werden in Lovable Cloud gespeichert und zur Bearbeitung an den Projektinhaber gemeldet. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Kommunikation). Bitte übermittle keine Gesundheitsbefunde oder anderen sensiblen Angaben.',
            'Wenn du per WhatsApp, Telefon oder Instagram Kontakt aufnimmst, verarbeiten wir die Daten, die du uns dabei mitteilst — Name, Nummer, Anliegen — um das Gespräch zu führen und, falls gewünscht, eine Zusammenarbeit vorzubereiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung oder Erfüllung eines Vertrags) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer nachvollziehbaren Kommunikation).',
          ],
        },
        {
          h: 'Hosting',
          p: [
            'Die Website wird über die Lovable-Plattform bereitgestellt. Beim Aufruf entstehen serverseitige Protokolldaten (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser). Das ist technisch nötig, um die Seite auszuliefern und Angriffe abzuwehren. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.',
          ],
        },
        {
          h: 'Schriftarten',
          p: [
            'Diese Seite lädt die Schriften „Barlow Condensed“ und „DM Sans“ von Google Fonts. Dabei kann deine IP-Adresse an Google Ireland Limited bzw. Google LLC (USA) übermittelt werden. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (einheitliche, schnelle Darstellung).',
          ],
        },
        {
          h: 'KI-Bewegungsfinder',
          p: [
            'Wenn du den KI-Bewegungsfinder nutzt, wird der von dir eingegebene Text zu deinem Ziel oder deinem Anliegen an den Lovable AI Gateway übermittelt und dort von einem KI-Modell verarbeitet, um dir eine passende Säule oder ein passendes Modul vorzuschlagen. Die Verarbeitung erfolgt nur, wenn du den Finder absendest.',
            'Wenn du anschließend „Mit Michél besprechen“ öffnest, werden dein abgesendetes Ziel und die Empfehlung in einen WhatsApp-Link übernommen. Damit gelangt der Text beim Öffnen zu WhatsApp. Du entscheidest dort selbst, ob du die Nachricht bearbeitest oder sendest.',
            'Bitte gib dabei keine sensiblen oder unnötigen personenbezogenen Daten ein. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer benutzerfreundlichen Orientierung auf der Website).',
          ],
        },
        {
          h: 'WhatsApp und Instagram',
          p: [
            'Links zu WhatsApp und Instagram führen zu Diensten der Meta Platforms Ireland Limited. Sobald du sie öffnest, gelten deren Datenschutzbestimmungen. Eine Übermittlung findet erst statt, wenn du den Link selbst anklickst.',
          ],
        },
        {
          h: 'Nutzungsmessung',
          p: [
            'Die Website nutzt die in Lovable integrierte Besuchsmessung. Zusätzlich werden das Absenden des Finders und Klicks auf WhatsApp, Kalender und Telefon als Ereignisse erfasst. Die zusätzlichen Ereignisse enthalten nur Kontaktkanal, Seitenbereich und gegebenenfalls das empfohlene Angebot, nicht deinen Namen, Kontaktdaten oder den eingegebenen Zieltext. Ein Kontaktklick ist keine bestätigte Buchung. Es werden keine zusätzlichen Werbe- oder Remarketing-Dienste eingebunden.',
          ],
        },
        {
          h: 'Speicherdauer',
          p: [
            'Serverprotokolle des Hosters werden in dessen üblichen Fristen gelöscht. Nachrichten, die du uns schickst, behalten wir so lange, wie es für die Anfrage oder eine laufende Betreuung nötig ist — oder solange gesetzliche Aufbewahrungspflichten gelten.',
          ],
        },
        {
          h: 'Deine Rechte',
          p: [
            'Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch gegen Verarbeitungen, die auf Art. 6 Abs. 1 lit. f DSGVO beruhen. Außerdem kannst du dich bei einer Datenschutzaufsichtsbehörde beschweren. Zuständig ist in der Regel die Behörde deines Wohnsitzes.',
          ],
        },
      ],
    },
}
