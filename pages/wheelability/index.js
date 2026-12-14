import Head from 'next/head'
import styled from '@emotion/styled'
import { useLocale } from '../../lib/utils/use-locale'

const APP_STORE_URL = 'https://apps.apple.com/us/app/wheelability/id1618428737'
const GOOGLE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.appademin.scimovement'

const text = {
  en: {
    common: {
      appStoreAlt: 'Download on the App Store',
      googlePlayAlt: 'Get it on Google Play',
      portraitShotAlt: 'Wheelability app portrait screenshot',
      contactName: 'Tobias Holmlund, PhD',
      inquirySubject: 'Wheelability Inquiry',
      tobiasPortraitAlt: 'Portrait of Tobias Holmlund',
    },
    meta: {
      title: 'Wheelability | Personalized Health Management',
      description:
        'Wheelability is an AI powered health management app for wheelchair users, developed through clinical research and participatory design.',
    },
    hero: {
      badge: 'Research-Driven mHealth Platform',
      title: 'Wheelability',
      subtitle: 'Personalized Health Management for Wheelchair Users',
      description:
        'An AI powered tool developed through clinical research and participatory design to reduce secondary complications and improve everyday health for wheelchair users.',
      nav: [
        'About',
        'The Problem',
        'Our Solution',
        'Team',
        'Pilot Info',
        'Contact',
      ],
    },
    about: {
      eyebrow: 'About the Project',
      title: 'Built from clinical evidence, designed with users.',
      lead: 'Wheelability is a research-driven mobile health application designed for individuals who are wheelchair dependent due to neurological conditions such as spinal cord injury (SCI). The app integrates wearable sensor data, self-reported symptoms, and AI-generated insights to support day-to-day health decision making.',
      card1Title: 'Research and Participatory Design',
      card1Body:
        'Powered by evidence from more than 650 physiological measurements and participatory design, Wheelability translates complex health data into clear, actionable feedback.',
      card2Title: 'Developed in Collaboration',
      card2Body:
        'Wheelability is developed in close collaboration between Karolinska Institutet, University of Gothenburg (Appademin), and Ryggmärgsskadecentrum in Stockholm.',
    },
    problem: {
      eyebrow: 'The Problem We Aim to Solve',
      title: 'Secondary complications often develop between clinic visits.',
      lead: 'Living with SCI or similar neurological conditions can involve loss of sensory feedback, lower activity levels, and fragmented follow-up routines. Together, these factors can reduce independence, quality of life, and increase healthcare utilization.',
      challengesTitle: 'Everyday Challenges',
      challenges: [
        'Loss of sensory feedback: reduced ability to detect pain, pressure, temperature, and bladder or bowel cues.',
        'Sedentary lifestyle due to paralysis, fatigue, and equipment limitations.',
        'Difficulty maintaining physical activity and understanding energy expenditure.',
        'Fragmented follow-up routines and limited clinical time.',
      ],
      complicationsTitle: 'Common Secondary Complications',
      complications: [
        'Pressure ulcers',
        'Urinary infections',
        'Bowel dysfunction',
        'Neuropathic and musculoskeletal pain',
        'Spasticity',
      ],
    },
    solution: {
      eyebrow: 'Our Solution',
      title: 'Three connected pillars for proactive health support.',
      lead: 'Wheelability enables continuous health monitoring and proactive intervention outside the clinic, in everyday life.',
      cards: [
        {
          title: 'Wearable Health Monitoring',
          body: 'A Pine smartwatch records movement minutes, heart rate, activity-related energy expenditure, and sedentary patterns (total time, bouts, and breaks).',
        },
        {
          title: 'Self-Reported Health Modules',
          body: 'Inside the app, users can log pain (nociceptive and neuropathic), pressure relief routines, bladder and bowel management, spasticity episodes, and skin checks.',
        },
        {
          title: 'AI-Powered Feedback',
          body: 'Generative AI analyzes holistic data to provide personalized recommendations, early warning signals, clear explanations, and behavior-linked insights such as sedentary time plus low pressure relief increasing ulcer risk.',
        },
      ],
    },
    team: {
      eyebrow: 'The Wheelability Team',
      title: 'An interdisciplinary collaboration across research and care.',
      lead: 'Wheelability combines expertise in SCI rehabilitation, human-computer interaction, AI, behavior change, and participatory design, shaped continuously with end users and clinicians.',
      cards: [
        {
          title: 'Lead Researcher',
          paragraphs: [
            'Tobias Holmlund, PhD, Assistant Professor, Karolinska Institutet - SCI rehabilitation, energy expenditure research, clinical integration.',
          ],
        },
        {
          title: 'Co-Applicants and Senior Collaborators',
          paragraphs: [
            'Prof. Alexandra Weilenmann (University of Gothenburg) - Interaction design, mobile and wearable technology research.',
            'Mattias Rost, PhD (University of Gothenburg) - Human-centered AI, interaction design.',
            'Dr. Swen Gaudl (University of Gothenburg) - AI, computational systems, wearable technology.',
          ],
        },
        {
          title: 'Engineering and Behavior Design',
          paragraphs: [
            'Sebastian Andreasson, Research Engineer - App development and prototyping.',
            'Dr. Vasiliki Mylonopoulou (University of Gothenburg) - Behavior change, participatory design, and technology evaluation for chronic conditions.',
          ],
        },
        {
          title: 'Clinical and End-User Partners',
          paragraphs: [
            'Ryggmärgsskadecentrum, Stockholm - Clinical expertise and end user involvement, with a central role in founding the project.',
            'Plus SCI clinicians, physiotherapists, and participating end users shaping the app through co-design workshops.',
          ],
        },
      ],
    },
    pilot: {
      eyebrow: 'Want to Try It?',
      title: 'Pilot participant information.',
      left: {
        deviceTitle: 'Device Requirements',
        deviceItems: [
          'Pine smartwatch (models supporting raw activity and heart rate data).',
          'Android or iOS smartphone capable of running the Wheelability testing app.',
        ],
        firmwareTitle: 'Installing Firmware (if required)',
        firmwareItems: [
          'Modified firmware enabling access to raw accelerometry.',
          'Wheelability data collection service.',
          'Your research coordinator will guide you through setup - no technical background required.',
        ],
        installTitle: 'Installing the App',
        installItems: [
          'Distributed via App Store (iOS) and Google Play (Android).',
          'Participants receive a download link, personal login, and setup instructions by email or in person.',
        ],
      },
      right: {
        title: 'How to Use the App',
        steps: [
          'Wear the smartwatch throughout the day.',
          'Open the app once daily to log symptoms and complete bowel, bladder, pain, and pressure relief entries.',
          'Review AI-generated insights.',
          'Receive prompts for pressure relief, fluid intake, or activity.',
          'Share data with your clinician if you wish (optional).',
        ],
        footnote:
          'During pilot phases, the research team is available for onboarding, support, and feedback.',
      },
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Collaboration, clinical interest, and pilot participation.',
      lead: 'We welcome collaboration and questions from rehabilitation centers, clinicians, researchers, and potential pilot participants.',
      cardTitle: 'Project Lead',
      position: 'Assistant Professor, Karolinska Institutet',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      phonePlaceholder: '+46852488820',
      additionalLabel: 'Additional contacts:',
      additional: [
        'Mattias Rost, PhD - University of Gothenburg (Human-centered AI, interaction design)',
        'Dr. Swen Gaudl - University of Gothenburg (AI, computational systems, wearable technology)',
        'Sebastian Andreasson - Research Engineer (App development and prototyping)',
      ],
      cta: 'Contact the Wheelability Team',
    },
  },
  sv: {
    common: {
      appStoreAlt: 'Ladda ner i App Store',
      googlePlayAlt: 'Hämta på Google Play',
      portraitShotAlt: 'Porträttskärm från Wheelability-appen',
      contactName: 'Tobias Holmlund, PhD',
      inquirySubject: 'Förfrågan om Wheelability',
      tobiasPortraitAlt: 'Porträtt av Tobias Holmlund',
    },
    meta: {
      title: 'Wheelability | Personlig hälsostyrning',
      description:
        'Wheelability är en AI-driven app för hälsostyrning för rullstolsanvändare, utvecklad genom klinisk forskning och deltagarbaserad design.',
    },
    hero: {
      badge: 'Forskningsdriven mHealth-plattform',
      title: 'Wheelability',
      subtitle: 'Personlig hälsostyrning för rullstolsanvändare',
      description:
        'Ett AI-drivet verktyg utvecklat genom klinisk forskning och deltagarbaserad design för att minska sekundära komplikationer och förbättra vardaglig hälsa för rullstolsanvändare.',
      nav: [
        'Om projektet',
        'Problemet',
        'Vår lösning',
        'Team',
        'Pilotinfo',
        'Kontakt',
      ],
    },
    about: {
      eyebrow: 'Om projektet',
      title: 'Byggt på klinisk evidens och utformat med användare.',
      lead: 'Wheelability är en forskningsdriven mobil hälsoapplikation utformad för personer som är rullstolsberoende på grund av neurologiska tillstånd, såsom ryggmärgsskada (SCI). Appen integrerar data från bärbara sensorer, självrapporterade symtom och AI-genererade insikter för att stödja dagliga hälsobeslut.',
      card1Title: 'Forskning och deltagarbaserad design',
      card1Body:
        'Med stöd av evidens från mer än 650 fysiologiska mätningar och deltagarbaserad design översätter Wheelability komplex hälsodata till tydlig och handlingsbar återkoppling.',
      card2Title: 'Utvecklat i samverkan',
      card2Body:
        'Wheelability utvecklas i nära samarbete mellan Karolinska Institutet, Göteborgs universitet (Appademin) och Ryggmärgsskadecentrum i Stockholm.',
    },
    problem: {
      eyebrow: 'Problemet vi vill lösa',
      title: 'Sekundära komplikationer uppstår ofta mellan vårdbesök.',
      lead: 'Att leva med SCI eller liknande neurologiska tillstånd innebär ofta förlust av sensorisk återkoppling, lägre aktivitetsnivåer och fragmenterad uppföljning. Tillsammans kan dessa faktorer minska självständighet och livskvalitet samt öka vårdbehovet.',
      challengesTitle: 'Utmaningar i vardagen',
      challenges: [
        'Förlust av sensorisk återkoppling: minskad förmåga att upptäcka smärta, tryck, temperatur samt signaler från blåsa och tarm.',
        'Stillasittande livsstil på grund av förlamning, trötthet och begränsningar i utrustning.',
        'Svårigheter att upprätthålla fysisk aktivitet och förstå energiförbrukning.',
        'Fragmenterade uppföljningsrutiner och begränsad klinisk tid.',
      ],
      complicationsTitle: 'Vanliga sekundära komplikationer',
      complications: [
        'Trycksår',
        'Urinvägsinfektioner',
        'Tarmdysfunktion',
        'Neuropatisk och muskuloskeletal smärta',
        'Spasticitet',
      ],
    },
    solution: {
      eyebrow: 'Vår lösning',
      title: 'Tre sammanhängande pelare för proaktivt hälsostöd.',
      lead: 'Wheelability möjliggör kontinuerlig hälsomonitorering och proaktiva insatser utanför kliniken, i vardagen.',
      cards: [
        {
          title: 'Bärbar hälsomonitorering',
          body: 'En Pine-smartklocka registrerar rörelseminuter, hjärtfrekvens, aktivitetsrelaterad energiförbrukning och stillasittandemönster (total tid, perioder och avbrott).',
        },
        {
          title: 'Självrapporterade hälsomoduler',
          body: 'I appen kan användaren logga smärta (nociceptiv och neuropatisk), tryckavlastningsrutiner, blås- och tarmhantering, spasticitetsepisoder och hudkontroller.',
        },
        {
          title: 'AI-driven återkoppling',
          body: 'Generativ AI analyserar helhetsdata för att ge personliga rekommendationer, tidiga varningssignaler, tydliga förklaringar och beteendekopplade insikter, exempelvis att hög stillasittandetid tillsammans med låg tryckavlastning ökar risken för trycksår.',
        },
      ],
    },
    team: {
      eyebrow: 'Wheelability-teamet',
      title: 'Ett tvärvetenskapligt samarbete mellan forskning och vård.',
      lead: 'Wheelability samlar kompetens inom SCI-rehabilitering, människa-datorinteraktion, AI, beteendeförändring och deltagarbaserad design, kontinuerligt format tillsammans med slutanvändare och kliniker.',
      cards: [
        {
          title: 'Huvudansvarig forskare',
          paragraphs: [
            'Tobias Holmlund, PhD, biträdande lektor, Karolinska Institutet - SCI-rehabilitering, forskning om energiförbrukning, klinisk integration.',
          ],
        },
        {
          title: 'Medsökande och seniora samarbetspartner',
          paragraphs: [
            'Prof. Alexandra Weilenmann (Göteborgs universitet) - Interaktionsdesign, forskning om mobil och bärbar teknik.',
            'Mattias Rost, PhD (Göteborgs universitet) - Människocentrerad AI, interaktionsdesign.',
            'Dr. Swen Gaudl (Göteborgs universitet) - AI, beräkningssystem, bärbar teknik.',
          ],
        },
        {
          title: 'Utveckling och beteendedesign',
          paragraphs: [
            'Sebastian Andreasson, forskningsingenjör - Apputveckling och prototypframtagning.',
            'Dr. Vasiliki Mylonopoulou (Göteborgs universitet) - Beteendeförändring, deltagarbaserad design och utvärdering av teknik för kroniska tillstånd.',
          ],
        },
        {
          title: 'Kliniska partner och slutanvändare',
          paragraphs: [
            'Ryggmärgsskadecentrum, Stockholm - Klinisk expertis och stark involvering av slutanvändare, med en central roll i projektets uppstart.',
            'Samt SCI-kliniker, fysioterapeuter och deltagande slutanvändare som formar appen genom co-design-workshops.',
          ],
        },
      ],
    },
    pilot: {
      eyebrow: 'Vill du testa?',
      title: 'Information för pilotdeltagare.',
      left: {
        deviceTitle: 'Krav på enheter',
        deviceItems: [
          'Pine-smartklocka (modeller som stödjer rå aktivitets- och hjärtfrekvensdata).',
          'Android- eller iOS-smartphone som kan köra testversionen av Wheelability-appen.',
        ],
        firmwareTitle: 'Installera firmware (vid behov)',
        firmwareItems: [
          'Modifierad firmware som möjliggör åtkomst till rå accelerometerdata.',
          'Wheelabilitys datainsamlingstjänst.',
          'Din forskningskoordinator guidar dig i installationen - inga tekniska förkunskaper krävs.',
        ],
        installTitle: 'Installera appen',
        installItems: [
          'Distribueras via App Store (iOS) och Google Play (Android).',
          'Deltagare får nedladdningslänk, personlig inloggning och installationsinstruktioner via e-post eller på plats.',
        ],
      },
      right: {
        title: 'Så använder du appen',
        steps: [
          'Bär smartklockan under dagen.',
          'Öppna appen en gång per dag för att logga symtom och fylla i uppgifter om tarm, blåsa, smärta och tryckavlastning.',
          'Granska AI-genererade insikter.',
          'Få påminnelser om tryckavlastning, vätskeintag eller aktivitet.',
          'Dela data med din kliniker om du vill (valfritt).',
        ],
        footnote:
          'Under pilotfaserna finns forskarteamet tillgängligt för onboarding, support och återkoppling.',
      },
    },
    contact: {
      eyebrow: 'Kontakt',
      title: 'Samarbeten, kliniskt intresse och pilotdeltagande.',
      lead: 'Vi välkomnar samarbeten och frågor från rehabiliteringscenter, kliniker, forskare och potentiella pilotdeltagare.',
      cardTitle: 'Projektledare',
      position: 'Biträdande lektor, Karolinska Institutet',
      emailLabel: 'E-post',
      phoneLabel: 'Telefon',
      phonePlaceholder: '+46852488820',
      additionalLabel: 'Ytterligare kontakter:',
      additional: [
        'Mattias Rost, PhD - Göteborgs universitet (människocentrerad AI, interaktionsdesign)',
        'Dr. Swen Gaudl - Göteborgs universitet (AI, beräkningssystem, bärbar teknik)',
        'Sebastian Andreasson - Forskningsingenjör (apputveckling och prototypframtagning)',
      ],
      cta: 'Kontakta Wheelability-teamet',
    },
  },
}

const Section = styled.section`
  --bg: #f6f8fb;
  --ink: #0f172a;
  --muted: #5a6474;
  --line: #d7e0ea;

  position: relative;
  padding: 88px 6vw;
  border-top: 1px solid var(--line);
  background: var(--bg);
  color: var(--ink);
  scroll-margin-top: 84px;

  @media (max-width: 900px) {
    padding: 72px 5vw;
  }
`

const Hero = styled(Section)`
  min-height: calc(100vh - 120px);
  margin-top: -40px;
  padding: 36px 6vw 40px;
  border-top: none;
  background:
    radial-gradient(
      circle at 85% 10%,
      rgba(83, 160, 255, 0.25),
      transparent 42%
    ),
    radial-gradient(
      circle at 10% 90%,
      rgba(38, 198, 218, 0.16),
      transparent 45%
    ),
    linear-gradient(180deg, #f5faff 0%, #eff5ff 100%);

  @media (max-width: 900px) {
    padding: 30px 5vw 32px;
    min-height: auto;
  }
`

const HeroInner = styled.div`
  max-width: 1260px;
  margin: 0 auto;
  min-height: calc(100vh - 240px);
  display: grid;
  gap: 28px;
  align-items: center;
  grid-template-columns: 1fr 1fr;

  @media (max-width: 1040px) {
    grid-template-columns: 1fr;
  }
`

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid #bfdbfe;
  background: rgba(255, 255, 255, 0.7);
  color: #1d4ed8;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`

const HeroCopy = styled.div`
  font-family: 'Sora', 'Poppins', sans-serif;

  > h1 {
    margin: 14px 0 0;
    font-size: clamp(42px, 6vw, 74px);
    line-height: 0.95;
    letter-spacing: -0.04em;
    color: #0b1529;
  }

  > h2 {
    margin: 14px 0 0;
    max-width: 18ch;
    font-weight: 600;
    letter-spacing: -0.02em;
    font-size: clamp(21px, 2.4vw, 30px);
    color: #1f2f45;
  }

  > p {
    margin: 20px 0 0;
    max-width: 56ch;
    font-size: 18px;
    line-height: 1.75;
    color: #334155;
  }
`

const StoreRow = styled.div`
  margin-top: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  > a {
    display: inline-flex;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.12);
    transition:
      transform 180ms ease,
      box-shadow 180ms ease;
  }

  > a:hover {
    transform: translateY(-2px);
    box-shadow: 0 20px 36px rgba(15, 23, 42, 0.2);
  }

  > a > img {
    width: 190px;
    height: auto;
    display: block;
  }
`

const HeroShots = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;

  @media (max-width: 560px) {
    padding: 6px 0 0;
  }
`

const ShotCard = styled.div`
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  width: min(360px, 92%);
  box-shadow: none;
  transform: translateY(0);
  animation: floatIn 720ms ease both;

  > img {
    width: 100%;
    display: block;
    border-radius: 0;
    object-fit: contain;
  }

  @keyframes floatIn {
    0% {
      opacity: 0;
      transform: translateY(30px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
`

const SectionInner = styled.div`
  max-width: 1140px;
  margin: 0 auto;
`

const Eyebrow = styled.p`
  margin: 0;
  color: #0f5ea8;
  font-family: 'Sora', 'Poppins', sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`

const Title = styled.h2`
  margin: 12px 0 0;
  font-family: 'Sora', 'Poppins', sans-serif;
  font-size: clamp(30px, 4vw, 52px);
  line-height: 1.02;
  letter-spacing: -0.03em;
`

const Lead = styled.p`
  margin: 18px 0 0;
  max-width: 70ch;
  color: #334155;
  font-size: 18px;
  line-height: 1.8;
`

const SectionNav = styled.nav`
  margin-top: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  > a {
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
    color: #134e8a;
    border: 1px solid #bfdbfe;
    background: #ffffff;
    border-radius: 999px;
    padding: 8px 14px;
    transition:
      background 180ms ease,
      color 180ms ease;
  }

  > a:hover {
    background: #0f5ea8;
    color: #fff;
  }
`

const Split = styled.div`
  margin-top: 28px;
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr 1fr;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`

const Panel = styled.div`
  border: 1px solid #dbe8f8;
  border-radius: 24px;
  background: #fff;
  padding: 24px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);

  > h3 {
    margin: 0;
    font-size: 23px;
    color: #111b33;
  }

  > p {
    margin: 14px 0 0;
    color: #3a4a61;
    line-height: 1.8;
  }
`

const BulletList = styled.ul`
  margin: 14px 0 0;
  padding-left: 20px;
  color: #3a4a61;
  line-height: 1.85;

  li + li {
    margin-top: 10px;
  }
`

const NumberGrid = styled.div`
  margin-top: 28px;
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(3, minmax(0, 1fr));

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`

const NumberCard = styled.article`
  border-radius: 24px;
  border: 1px solid #cddff3;
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
  padding: 24px;

  > span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 12px;
    background: #dbeafe;
    color: #1d4ed8;
    font-weight: 700;
  }

  > h3 {
    margin: 14px 0 0;
    font-size: 22px;
    color: #0f172a;
  }

  > p {
    margin: 12px 0 0;
    color: #415067;
    line-height: 1.8;
  }
`

const TeamGrid = styled.div`
  margin-top: 28px;
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

const TeamCard = styled.article`
  border: 1px solid #d8e5f4;
  border-radius: 20px;
  background: #fff;
  padding: 20px;

  > h3 {
    margin: 0;
    font-size: 18px;
    color: #0f172a;
  }

  > p {
    margin: 10px 0 0;
    color: #405069;
    line-height: 1.75;
  }
`

const StepList = styled.ol`
  margin: 20px 0 0;
  padding-left: 24px;
  color: #334155;
  line-height: 1.9;

  li + li {
    margin-top: 6px;
  }
`

const ContactGrid = styled.div`
  margin-top: 28px;
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr 260px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

const ContactCard = styled.div`
  border: 1px solid #cfe0f3;
  background: #fff;
  border-radius: 24px;
  padding: 24px;

  > h3 {
    margin: 0;
    font-size: 26px;
  }

  > p {
    margin: 10px 0 0;
    line-height: 1.8;
    color: #3f4f67;
  }
`

const PortraitImage = styled.img`
  width: 100%;
  max-width: 260px;
  min-height: 320px;
  border-radius: 24px;
  border: 1px solid #cfe0f3;
  object-fit: cover;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.12);
`

const CTA = styled.a`
  display: inline-flex;
  margin-top: 18px;
  text-decoration: none;
  border-radius: 12px;
  background: #0f5ea8;
  color: #fff;
  font-weight: 600;
  padding: 11px 16px;

  :hover {
    background: #0d4d89;
  }
`

export default function WheelabilityPage() {
  const locale = useLocale() === 'sv' ? 'sv' : 'en'
  const t = text[locale]
  const heroPhoneScreenshot =
    locale === 'sv'
      ? '/img/wheelability/phone-sv.png'
      : '/img/wheelability/phone-en.png'

  return (
    <>
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
      </Head>

      <Hero id="top">
        <HeroInner>
          <HeroCopy>
            <Badge>{t.hero.badge}</Badge>
            <h1>{t.hero.title}</h1>
            <h2>{t.hero.subtitle}</h2>
            <p>{t.hero.description}</p>
            <StoreRow>
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                <img
                  src="/img/assets/appstore-badge.png"
                  alt={t.common.appStoreAlt}
                />
              </a>
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/img/assets/google-play-badge.png"
                  alt={t.common.googlePlayAlt}
                />
              </a>
            </StoreRow>
            <SectionNav>
              <a href="#about">{t.hero.nav[0]}</a>
              <a href="#problem">{t.hero.nav[1]}</a>
              <a href="#solution">{t.hero.nav[2]}</a>
              <a href="#team">{t.hero.nav[3]}</a>
              <a href="#pilot">{t.hero.nav[4]}</a>
              <a href="#contact">{t.hero.nav[5]}</a>
            </SectionNav>
          </HeroCopy>

          <HeroShots>
            <ShotCard>
              <img src={heroPhoneScreenshot} alt={t.common.portraitShotAlt} />
            </ShotCard>
          </HeroShots>
        </HeroInner>
      </Hero>

      <Section id="about">
        <SectionInner>
          <Eyebrow>{t.about.eyebrow}</Eyebrow>
          <Title>{t.about.title}</Title>
          <Lead>{t.about.lead}</Lead>
          <Split>
            <Panel>
              <h3>{t.about.card1Title}</h3>
              <p>{t.about.card1Body}</p>
            </Panel>
            <Panel>
              <h3>{t.about.card2Title}</h3>
              <p>{t.about.card2Body}</p>
            </Panel>
          </Split>
        </SectionInner>
      </Section>

      <Section id="problem" style={{ '--bg': '#f9fbff' }}>
        <SectionInner>
          <Eyebrow>{t.problem.eyebrow}</Eyebrow>
          <Title>{t.problem.title}</Title>
          <Lead>{t.problem.lead}</Lead>
          <Split>
            <Panel>
              <h3>{t.problem.challengesTitle}</h3>
              <BulletList>
                {t.problem.challenges.map((item, idx) => (
                  <li key={`problem-challenge-${idx}`}>{item}</li>
                ))}
              </BulletList>
            </Panel>
            <Panel>
              <h3>{t.problem.complicationsTitle}</h3>
              <BulletList>
                {t.problem.complications.map((item, idx) => (
                  <li key={`problem-complication-${idx}`}>{item}</li>
                ))}
              </BulletList>
            </Panel>
          </Split>
        </SectionInner>
      </Section>

      <Section id="solution">
        <SectionInner>
          <Eyebrow>{t.solution.eyebrow}</Eyebrow>
          <Title>{t.solution.title}</Title>
          <Lead>{t.solution.lead}</Lead>

          <NumberGrid>
            {t.solution.cards.map((card, idx) => (
              <NumberCard key={`solution-card-${idx}`}>
                <span>{idx + 1}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </NumberCard>
            ))}
          </NumberGrid>
        </SectionInner>
      </Section>

      <Section id="team" style={{ '--bg': '#f4f8ff' }}>
        <SectionInner>
          <Eyebrow>{t.team.eyebrow}</Eyebrow>
          <Title>{t.team.title}</Title>
          <Lead>{t.team.lead}</Lead>

          <TeamGrid>
            {t.team.cards.map((card, idx) => (
              <TeamCard key={`team-card-${idx}`}>
                <h3>{card.title}</h3>
                {card.paragraphs.map((paragraph, pIdx) => (
                  <p key={`team-paragraph-${idx}-${pIdx}`}>{paragraph}</p>
                ))}
              </TeamCard>
            ))}
          </TeamGrid>
        </SectionInner>
      </Section>

      <Section id="contact" style={{ '--bg': '#eef6ff' }}>
        <SectionInner>
          <Eyebrow>{t.contact.eyebrow}</Eyebrow>
          <Title>{t.contact.title}</Title>
          <Lead>{t.contact.lead}</Lead>

          <ContactGrid>
            <ContactCard>
              <h3>{t.contact.cardTitle}</h3>
              <p>
                {t.common.contactName}
                <br />
                {t.contact.position}
                <br />
                {t.contact.emailLabel}:{' '}
                <a href="mailto:tobias.holmlund@ki.se">tobias.holmlund@ki.se</a>
                <br />
                {t.contact.phoneLabel}: {t.contact.phonePlaceholder}
              </p>

              <p>
                {t.contact.additionalLabel}
                <br />
                {t.contact.additional.map((item, idx) => (
                  <span key={`contact-additional-${idx}`}>
                    {item}
                    <br />
                  </span>
                ))}
              </p>

              <CTA
                href={`mailto:tobias.holmlund@ki.se?subject=${encodeURIComponent(
                  t.common.inquirySubject
                )}`}
              >
                {t.contact.cta}
              </CTA>
            </ContactCard>

            <PortraitImage
              src="/img/wheelability/tobhol.jpeg"
              alt={t.common.tobiasPortraitAlt}
            />
          </ContactGrid>
        </SectionInner>
      </Section>
    </>
  )
}
