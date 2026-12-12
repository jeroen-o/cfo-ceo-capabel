/* CFO Capabel – gedeelde data en opbouw (geen build-step, geen externe API's) */
const CFO = 'https://cfocapabel.nl';
const CEO = 'https://ceocapabel.nl';

const ICONS = {
  chart:'<svg viewBox="0 0 24 24"><path d="M3 3h2v16h16v2H3V3zm4 12 4-4 3 3 5-6 1.5 1.3L14 17l-3-3-2.6 2.6L7 15z"/></svg>',
  bank:'<svg viewBox="0 0 24 24"><path d="M12 2 2 7v2h20V7L12 2zM4 11v7h3v-7H4zm6.5 0v7h3v-7h-3zM17 11v7h3v-7h-3zM2 20v2h20v-2H2z"/></svg>',
  factory:'<svg viewBox="0 0 24 24"><path d="M2 21V9l6 4V9l6 4V3h4v18H2z"/></svg>',
  chip:'<svg viewBox="0 0 24 24"><path d="M8 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 8h2v2H3zm0 3h2v2H3zm0 3h2v2H3zm16-6h2v2h-2zm0 3h2v2h-2zm0 3h2v2h-2z"/></svg>',
  hands:'<svg viewBox="0 0 24 24"><path d="M11 6 7.5 9.5a1.5 1.5 0 0 0 2.1 2.1L12 9.2l5 5 2-2V6h-3l-2-1.5L11 6zM2 10l3-3 3 2-4 4-2-3zm4.3 5.2L9 12.5l6.4 6.4a1.5 1.5 0 0 1-2.1 2.1l-7-5.8z"/></svg>',
  li:'<svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.1 21 14.3V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.5-2.25 3.1v6H9z"/></svg>'
};
// lijn-iconen in de stijl van cfocapabel.nl
const LINE = {
  person:'<svg viewBox="0 0 48 48"><circle cx="24" cy="13" r="7"/><path d="M10 44v-8c0-6 5-10 14-10s14 4 14 10v8"/><path d="M21 26l3 8 3-8M24 34v10"/></svg>',
  clock:'<svg viewBox="0 0 48 48"><circle cx="24" cy="13" r="7"/><path d="M10 44v-8c0-6 5-10 14-10s14 4 14 10v8"/><circle cx="35" cy="35" r="7" fill="#fff"/><path d="M35 31v4l3 2"/></svg>',
  puzzle:'<svg viewBox="0 0 48 48"><circle cx="15" cy="12" r="5"/><circle cx="33" cy="12" r="5"/><path d="M5 30c0-6 4-10 10-10s10 4 10 10M23 30c0-6 4-10 10-10s10 4 10 10"/><path d="M6 36h36v8H6z"/></svg>',
  hand:'<svg viewBox="0 0 48 48"><path d="M24 40 9 26a9 9 0 0 1 13-13l2 2 2-2a9 9 0 0 1 13 13z"/><path d="M17 24l5 5M21 20l6 6M26 17l5 5"/></svg>',
  chat:'<svg viewBox="0 0 48 48"><path d="M6 8h28v20H18l-8 7v-7H6z"/><path d="M38 18h4v18h-4v6l-7-6H20v-4"/><path d="M14 18h.1M20 18h.1M26 18h.1"/></svg>',
  head:'<svg viewBox="0 0 48 48"><path d="M14 44v-8c-5-3-8-8-8-14C6 12 14 4 24 4s16 7 16 15l3 7h-3v6c0 2-2 4-4 4h-4v8"/><path d="M22 14h10v12H22z"/><path d="M25 18h4"/></svg>',
  knight:'<svg viewBox="0 0 48 48"><path d="M14 44h22M16 38h18M18 38c0-8 6-10 6-16l-8 4-3-4 9-12c6 0 12 5 12 14 0 6-2 10-2 14"/><circle cx="25" cy="14" r="1"/></svg>',
  people:'<svg viewBox="0 0 48 48"><path d="M17 4h14v9H17z"/><circle cx="12" cy="22" r="4"/><circle cx="36" cy="22" r="4"/><circle cx="24" cy="28" r="4"/><path d="M4 38c0-4 4-7 8-7s8 3 8 7M28 38c0-4 4-7 8-7s8 3 8 7M16 44c0-4 4-7 8-7s8 3 8 7"/></svg>',
  rocket:'<svg viewBox="0 0 48 48"><path d="M24 4c6 5 9 12 9 20v10H15V24c0-8 3-15 9-20z"/><circle cx="24" cy="20" r="4"/><path d="M15 28l-5 6v6l5-4M33 28l5 6v6l-5-4M20 38l4 6 4-6"/></svg>'
};

/* ---------- verticals ---------- */
const VERTICALS = [
 {id:'private-equity', icon:'chart', title:'Private equity/M&A & buy-and-build', short:'Private equity & M&A',
  sub:'Private-equityhuizen, overnamebegeleiders en hun portfoliobedrijven',
  pitch:'CFO\'s en CEO\'s die weten wat een investeerder verwacht: van de eerste 100 dagen na de overname en het integreren van aankopen tot de verkoop.',
  lead:'Désirée van Boxtel', foto:'desiree-van-boxtel', linkedin:'https://www.linkedin.com/in/d%C3%A9sir%C3%A9e-van-boxtel-116538/',
  intro:'Na de deal begint het echte werk. Wij leveren CFO\'s en CEO\'s die het investeringsritme van private equity kennen: 100-dagenplan, waardecreatieplan, add-on-integratie en exit-readiness.',
  momenten:['Net overgenomen: 100-dagenplan en een rapportage op PE-niveau','Buy-and-build: integratie van add-ons in één finance-functie','Vertrek of uitval van de CFO of CEO in een portfoliobedrijf','Voorbereiding op exit: vendor due diligence en equity story','Refinanciering of dividend-recap'],
  diensten:[['Interim CEO of CFO','interim-cfo'],['Fractional CEO of CFO','fractional-cfo'],['Executive Search CEO of CFO','executive-search'],['Coaching & Advies','coaching-advies']],
  ideas:[
   {k:'Checklist',t:'De 100-dagenchecklist voor de CFO',u:'kennis/100-dagenchecklist-cfo/',p:'Van liquiditeit en bankconvenanten tot KPI\'s, rapportage en het financeteam: wat regelt een nieuwe CFO in dag 1–30, 31–60 en 61–100?'},
   {k:'Checklist',t:'De 100-dagenchecklist voor de CEO',u:'kennis/100-dagenchecklist-ceo/',p:'Van luisteren en mandaat tot strategie, prioriteiten en MT: wat regelt een nieuwe CEO in dag 1–30, 31–60 en 61–100?'},
   {k:'Scan',t:'Exit-readiness scan',p:'Score op data, forecastkwaliteit, VDD-gereedheid en management.'},
   {k:'Ronde tafel',t:'Operating partners aan tafel',p:'Twee keer per jaar, max. 12 deelnemers: waarom buy-and-build-integraties vastlopen.'},
   {k:'Benchmark',t:'De finance-functie in het PE-portfolio',p:'Jaarlijkse enquête onder CEO\'s en CFO\'s van portfoliobedrijven, met de uitkomsten gedeeld met alle deelnemers.'}],
  scan:['Is uw bedrijf de afgelopen 2 jaar overgenomen of heeft het een add-on gedaan?','Kost de maandrapportage meer dan 10 werkdagen?','Draaien de overgenomen bedrijven nog op eigen systemen?','Staat er binnen 3 jaar een exit of herfinanciering gepland?','Is er twijfel of de huidige CFO of CEO de volgende fase aankan?']},

 {id:'herstructurering', icon:'bank', title:'Herstructurering & financiers', short:'Herstructurering & financiers',
  sub:'Bedrijven in financieel zwaar weer, banken (bijzonder beheer) en andere financiers',
  pitch:'Rust, betrouwbare cijfers en een geloofwaardig herstelplan als de bank meekijkt. Onze CFO\'s en CEO\'s kennen beide kanten van de tafel.',
  lead:'Victor Verstappen', foto:'victor-verstappen', linkedin:'https://www.linkedin.com/in/victor-verstappen-b98b951/',
  intro:'Als de bank meekijkt, telt elke week. Onze CFO\'s en CEO\'s kennen beide kanten van de tafel. Zij brengen rust, betrouwbare cijfers en een geloofwaardig herstelplan waar financier en aandeelhouder op kunnen bouwen.',
  momenten:['Convenantbreuk of overdracht naar bijzonder beheer','Liquiditeitskrapte: 13-wekenprognose nodig','Een financier eist versterking van de directie (CFO, CEO of CRO)','WHOA-traject of herfinanciering','Doorstart of carve-out na herstructurering'],
  diensten:[['Interim CEO of CFO','interim-cfo'],['Parttime CEO of CFO','parttime-cfo'],['Coaching & Advies','coaching-advies'],['Executive Search CEO of CFO','executive-search']],
  ideas:[
   {k:'Template',t:'13-wekenliquiditeitsprognose',p:'In het format dat bijzonder beheer verwacht. Direct bruikbaar.'},
   {k:'Gids',t:'"Uw bedrijf staat onder bijzonder beheer. Wat nu?"',p:'Wat de bank verwacht, welke termijnen er gelden en welke fouten u moet vermijden.'},
   {k:'Kennissessie',t:'Voor bijzonder beheer-teams',p:'Wanneer zet je een interim CEO of CFO in, en wat levert het op?'},
   {k:'Checklist',t:'Early-warning-signalen',p:'Samen met accountants: herken financiële problemen vóórdat de bank aan tafel zit.'}],
  scan:['Zijn er convenanten (bijna) doorbroken in de afgelopen 12 maanden?','Is er een liquiditeitsprognose van minimaal 13 weken vooruit?','Heeft de bank om extra informatie of een herstelplan gevraagd?','Daalt de marge al twee jaar op rij?','Is er onvoldoende financiële capaciteit om dit naast de dagelijkse operatie te doen?'],
  invert:[1]},

 {id:'familiebedrijven', icon:'factory', title:'Familiebedrijven & industrie', short:'Familiebedrijven & industrie',
  sub:'Familiebedrijven, maakindustrie en food',
  pitch:'Opvolging, professionalisering en verkoop: ons grootste team partners, met CFO\'s en CEO\'s die familiebedrijven van binnenuit kennen.',
  lead:'Jos Weijmer', foto:'jos-weijmer', linkedin:'https://www.linkedin.com/in/jos-weijmer-4506156/', img:'assets/team.webp',
  intro:'Familiebedrijven denken in generaties, maar sturing en leiding moeten vaak een stap mee groeien. Onze CFO\'s en CEO\'s helpen bij opvolging, het professionaliseren van de organisatie en een zorgvuldige verkoop, met respect voor wat er is opgebouwd.',
  momenten:['Opvolging: de volgende generatie of een externe CEO/CFO','Eerste RvC/RvA instellen of professionaliseren','Verkoop aan strategische koper of PE','Groei vraagt om ERP, kostprijsinzicht en planning','Food & industrie: druk op marge door grondstof-, energie- en loonkosten'],
  diensten:[['Parttime CEO of CFO','parttime-cfo'],['Fractional CEO of CFO','fractional-cfo'],['Interim CEO of CFO','interim-cfo'],['Executive Search CEO of CFO','executive-search']],
  ideas:[
   {k:'Stappenplan',t:'Opvolgingskompas',p:'Vijf fasen, van het eerste gesprek aan de keukentafel tot de overdracht.'},
   {k:'Bijeenkomst',t:'Familiebedrijven-ontbijt per regio',p:'Kleinschalig, met een ondernemer die vertelt over opvolging of verkoop.'},
   {k:'Kwartaalupdate',t:'Food-margemonitor',p:'Kostprijsdrivers (grondstoffen, energie, cao) en wat CEO\'s en CFO\'s eraan doen.'},
   {k:'Video',t:'"Aan tafel met..."',p:'Korte interviews met familieondernemers, hun CEO en hun CFO.'}],
  scan:['Is de DGA ouder dan 55 zonder vastgelegd opvolgingsplan?','Ontbreekt een onafhankelijke RvC of RvA?','Is de kostprijs per product of klant onvoldoende inzichtelijk?','Wordt een verkoop of overdracht binnen 5 jaar overwogen?','Is de financiële functie vooral administratief (geen sparringpartner)?']},

 {id:'tech-life-sciences', icon:'chip', title:'Tech & life sciences', short:'Tech & life sciences',
  sub:'Software, ICT, technologie, biotech en snelgroeiende bedrijven',
  pitch:'Van software tot biotech: financieringsrondes, de kaspositie bewaken en rapporteren aan investeerders, plus de stap van oprichter naar professionele directie.',
  lead:'Arjan Toor', foto:'arjan-toor', linkedin:'https://www.linkedin.com/in/arjan-toor-a524a98/',
  intro:'Scale-ups groeien vaak sneller dan hun finance-functie. Wij leveren CFO\'s die financieringsrondes, rapportage aan investeerders, kasbeheer en subsidies kennen, en CEO\'s die de overgang van oprichter naar professionele directie begeleiden. Zo kunnen de oprichters zich op product en markt richten.',
  momenten:['Voorbereiding op Series A/B of een venture debt-ronde','Runway < 18 maanden en burn moet omlaag','Investeerders vragen om professionele rapportage en board packs','Subsidies en regelingen (WBSO, Innovatiekrediet, EU) optimaliseren','Van founder-led naar professionele directie'],
  diensten:[['Fractional CEO of CFO','fractional-cfo'],['Parttime CEO of CFO','parttime-cfo'],['Scaling Up','scaling-up'],['Interim CEO of CFO','interim-cfo']],
  ideas:[
   {k:'Rekentool',t:'Runway- en burn-calculator',p:'Hoeveel maanden heeft u nog, en wat gebeurt er bij verschillende scenario\'s?'},
   {k:'Checklist',t:'Is uw finance-functie Series A-ready?',p:'De 20 punten waar investeerders in de due diligence naar kijken.'},
   {k:'Spreekuur',t:'Ask the CEO & CFO',p:'Een vast maandelijks spreekuur bij incubators en VC-fondsen, over financiering, groei en leiderschap.'},
   {k:'Kennisreeks',t:'SaaS- en biotech-metrics uitgelegd',p:'ARR, NRR, CAC-payback, mijlpaalfinanciering en R&D-capitalisatie.'}],
  scan:['Wordt er binnen 12 maanden een financieringsronde gepland?','Is de runway korter dan 18 maanden?','Doet een founder of office manager nu de finance?','Vragen investeerders om een betere rapportage of KPI-set?','Worden subsidieregelingen niet of maar deels benut?']},

 {id:'zorg-maatschappij', icon:'hands', title:'Diensten, zorg & maatschappij', short:'Diensten, zorg & maatschappij',
  sub:'Zorg, zakelijke dienstverlening, woningcorporaties en onderwijs',
  pitch:'CFO\'s en CEO\'s die de sector kennen en vaak zelf toezichthouder zijn. Ook voor het werven van bestuurders en toezichthouders.',
  lead:'Richard Bot', foto:'richard-bot', linkedin:'https://www.linkedin.com/in/richardbot1/',
  intro:'In zorg, wonen en onderwijs gaan financiële gezondheid en maatschappelijke opgave hand in hand. Onze CFO\'s en CEO\'s kennen de sector van binnenuit, ook vanuit hun eigen rol als bestuurder of toezichthouder.',
  momenten:['Tekorten, krappe arbeidsmarkt en druk op tarieven','Fusie of samenwerking tussen instellingen','Vacature in de raad van bestuur of raad van toezicht','Woningcorporaties: investeringsopgave versus financiële ratio\'s','Zakelijke dienstverlening: van partnership naar professionele organisatie'],
  diensten:[['Interim CEO of CFO','interim-cfo'],['Parttime CEO of CFO','parttime-cfo'],['Executive Search CEO of CFO','executive-search'],['Coaching & Advies','coaching-advies']],
  ideas:[
   {k:'Netwerk',t:'Toezichthoudersnetwerk',p:'Een pool van ervaren toezichthouders voor RvT, RvC en RvA.'},
   {k:'Handreiking',t:'Zelfevaluatie raad van toezicht',p:'Een praktisch format voor de jaarlijkse zelfevaluatie volgens de governancecodes.'},
   {k:'Masterclass',t:'Financieel bestuur en toezicht voor niet-financials',p:'Voor bestuurders en toezichthouders zonder financiële achtergrond.'},
   {k:'Benchmark',t:'Jaarverslagen-scan per sector',p:'Een jaarlijkse analyse van openbare jaarverslagen in zorg en wonen.'}],
  scan:['Komt er binnen 2 jaar een zetel vrij in de RvB of RvT/RvC?','Is het financiële resultaat het afgelopen jaar negatief geweest?','Staat er een fusie, samenwerking of grote investering op de agenda?','Ontbreekt er financiële expertise in de raad van toezicht?','Is de laatste externe governance-evaluatie langer dan 3 jaar geleden?']}
];

const MENU_CFO = [
 ['Over de CFO','chief-financial-officer/'],
 ['Interim CFO','dienst/interim-cfo/'],
 ['Parttime CFO','dienst/parttime-cfo/'],
 ['Fractional CFO','dienst/fractional-cfo/'],
 ['Executive Search CFO','dienst/executive-search/'],
 ['Coaching & Advies CFO','dienst/coaching-advies/']
];
const MENU_CEO = [
 ['Over de CEO','chief-executive-officer/'],
 ['Interim CEO','ceo/interim-ceo/'],
 ['Parttime CEO','ceo/parttime-ceo/'],
 ['Fractional CEO','ceo/fractional-ceo/'],
 ['Executive Search CEO','ceo/executive-search/'],
 ['Businesscoaching CEO','ceo/businesscoaching/'],
 ['Scaling Up','dienst/scaling-up/']
];
const DIENSTEN = [
 {t:'Interim CEO of CFO', slug:'interim-cfo', ico:'clock', p:'Een ervaren financieel of algemeen directeur die direct de leiding neemt bij vertrek, groei, een overname of een crisis.'},
 {t:'Parttime CEO of CFO', slug:'parttime-cfo', ico:'person', p:'Ervaren leiderschap zonder fulltime inzet: een CFO of CEO voor één of enkele dagen per week.'},
 {t:'Fractional CEO of CFO', slug:'fractional-cfo', ico:'puzzle', p:'Een vaste CFO of CEO voor een deel van de week, voor langere tijd en als volwaardig lid van uw directie.'},
 {t:'Executive Search CEO of CFO', slug:'executive-search', ico:'hand', p:'Wij vinden uw vaste CFO of CEO, geselecteerd door mensen die de rol zelf hebben vervuld.'},
 {t:'Coaching & Advies', slug:'coaching-advies', ico:'chat', p:'Pragmatisch advies en coaching voor directeuren, CFO\'s, CEO\'s en managementteams bij complexe vraagstukken.'},
 {t:'Scaling Up', slug:'scaling-up', ico:'rocket', p:'Een heldere langetermijnstrategie, vertaald naar concrete prioriteiten per kwartaal, volgens de Scaling Up-methode.'}
];

const WAARDEN = [
 {t:'Kennis & ervaring', ico:'head', p:'Bestuurders met jarenlange ervaring in de directiekamer, die uw sector kennen en breed inzetbaar zijn.'},
 {t:'Ondernemerschap', ico:'knight', p:'Ondernemers met lef, die strategisch denken en hands-on doorpakken. Proactief en besluitvaardig.'},
 {t:'Betrokkenheid', ico:'people', p:'Geen interimmer op afstand, maar onderdeel van uw team. Wij nemen verantwoordelijkheid en handelen transparant, integer en verbindend.'},
 {t:'Strategische executiekracht', ico:'rocket', p:'Denken én doen: wij schakelen moeiteloos tussen strategie en uitvoering en zijn een geloofwaardige gesprekspartner op elk niveau.'}
];

const CASES = [
 {logo:'aqualiner.png', t:'Interim CFO: van onrust naar rust en stabiliteit – Aqualiner', p:'Aqualiner kampte met oplopende verliezen en interne onrust. Een interim CFO bracht rust en stuurde richting break-even.', url:'klantcase/van-onrust-naar-rust-en-stabiliteit-aqualiner/'},
 {logo:'countus.webp', t:'CFO-begeleiding: van tegenvallend resultaat naar sterker rendement – Countus', p:'Countus Accountants wilde het rendement verbeteren en de organisatie stroomlijnen. Een CFO van Capabel begeleidde de transformatie richting 2030.', url:'klantcase/van-tegenvallend-resultaat-naar-sterker-rendement-countus/'},
 {logo:'karhof.png', t:'Interim CEO/COO: opnieuw uitgevonden, de weg naar duurzaam rendement – Karhof', p:'Na een overname kampte Karhof met instabiliteit. Een interim CEO/COO van Capabel bracht rust, richting en zichtbaar financieel herstel.', url:'klantcase/karhof-opnieuw-uitgevonden-de-weg-naar-duurzaam-rendement/'},
 {logo:'../img/ceo-dashdata.webp', t:'Businesscoaching: het vliegwiel voor groei – DashData', p:'DashData wilde gestructureerd en met focus doorgroeien. Met de Scaling Up-aanpak bouwde een Capabele CEO nieuwe routines als basis voor groei.', url:'klantcase/ceo-dashdata/'},
 {logo:'kiremko.jpg', t:'Interim CFO: van een gebrekkige SAP-implementatie naar verkoopklaar – Kiremko', p:'Kiremko groeide sterk, maar de SAP-implementatie faalde. Een interim CFO loste dit op en maakte het bedrijf verkoopklaar.', url:'klantcase/van-een-gebrekkige-sap-implementatie-naar-verkoopklaar/'},
 {logo:'../img/ceo-Logo-de-Schakels.webp', t:'Businesscoaching: rust, structuur en perspectief – De Schakels', p:'De Schakels in Ede wilde de organisatie verder op poten zetten. Met businesscoaching en het vliegwiel voor groei kwamen er rust, structuur en een helder doel.', url:'klantcase/ceo-de-schakels/'},
];

const TEAM = [
 ['Peter Waterman','peter-waterman'],['Jan-Willem Onink','jan-willem-onink'],['Désirée van Boxtel','desiree-van-boxtel'],['Aad Verveld','aad-verveld'],
 ['Arjan Toor','arjan-toor'],['Astrid Veldhuizen','astrid-veldhuizen'],['Christ van Giersbergen','christ-van-giersbergen'],['Frans van Lint','frans-van-lint'],
 ['Geert Rutgers','geert-rutgers'],['Inès de Wit','ines-de-wit'],['Jan-Evert Post','jan-evert-post'],['Jasper van Bommel','jasper-van-bommel'],
 ['John-Harold Every','john-harold-every'],['Klaar Snieders','klaar-snieders'],['Rebecca Hendriksen','rebecca-hendriksen'],['Richard Bot','richard-bot'],
 ['Robert van de Graaf','robert-van-de-graaf'],['Victor Verstappen','victor-verstappen'],['Jos Weijmer','jos-weijmer'],['Tim Draaijer','tim-draaijer'],['Bas Wismans','bas-wismans']
];

const WHITEPAPERS = [
 ['De Fractional CFO','whitepaper/de-fractional-cfo/'],
 ['De Chief Financial Officer','whitepaper/de-change-financial-officer/'],
 ['Changemanagement','whitepaper/changemanagement/'],
 ['Waarom een datagedreven strategie beter werkt dan de onderbuik van de ondernemer!','whitepaper/waarom-een-datagedreven-strategie-beter-werkt-dan-de-onderbuik-van-de-ondernemer/'],
 ['Private Equity in de zorg: een levensvatbaar plan?','whitepaper/private-equity-in-de-zorg-een-levensvatbaar-plan/']
];
const BLOGS = [
 ['Bedrijfsintegratie na bedrijfsovername','bedrijfsintegratie-na-bedrijfsovername/'],
 ['Kent u de cijfers nog nu uw organisatie groeit?','kent-u-de-cijfers-nog-nu-uw-organisatie-groeit/'],
 ['Drie zaken die goed draaiende bedrijven op orde hebben','drie-zaken-die-goed-draaiende-bedrijven-op-orde-hebben/'],
 ['Waarom de fractional CFO snel populairder wordt','waarom-de-fractional-cfo-snel-populairder-wordt/'],
 ['Bedrijfsintegratie? Deze checklist helpt u op weg','bedrijfsintegratie-deze-checklist-helpt-u-op-weg/']
];

const KLANTLOGO = ["Europarcs.webp", "Maxilia-groot.webp", "Nebig_logo.webp", "amarna-1.webp", "asbeter.webp", "asci.webp", "cargo-control-company.webp", "club-logistic-services.webp", "countus.webp", "damen-logo-300x56-1.webp", "dgpress.webp", "dianet.webp", "dyanix.webp", "eyra-leap.webp", "fonteyn.webp", "hca.webp", "karhof.webp", "kendrion.webp", "kiremko-1.webp", "lemtech.webp", "liante-zorggroep.webp", "mams.webp", "meander.webp", "microfix.webp", "mixmasters.webp", "nenspower.webp", "nictiz.webp", "nieuw-unicum.webp", "ooc.webp", "perpetual.webp", "pleco.webp", "pro-groep.webp", "prokino.webp", "pservices.webp", "rabelink.webp", "result-laboratorium.webp", "ruma.webp", "speakup.webp", "sra.webp", "timon.webp", "u-center.webp", "vanderheijden.webp", "vandoorne.webp", "vbt.webp", "vorm.webp", "wattlab.webp", "wepublic-1.webp", "zlm.webp", "zorggroep-almere.webp"];

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const $ = s => document.querySelector(s);
const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
const R = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/assets\/site\.js.*$/,'') : '';
const L = p => R + p;                       // link naar pagina binnen de site
const vUrl = v => L(`${v.id}.html`);
const leadOf = name => VERTICALS.find(v => v.lead === name);
const role = v => 'Directeur ' + v.title;

/* ---------- header & footer ---------- */
function header(){
  const page = document.body.dataset.page;
  return `
<a class="skip" href="#main">Direct naar de inhoud</a>
<div class="topbar" role="region" aria-label="Aankondiging"><div class="wrap">
  <div class="left">Lees onze whitepaper 'De Chief Financial Officer'. <a href="${L('whitepaper/de-change-financial-officer/')}">Bekijken</a></div>
</div></div>
<header class="hdr"><div class="wrap">
  <a class="logo" href="${L('')}"><img src="${L('assets/logo-cfo-ceo.svg')}" alt="CFO &amp; CEO Capabel" width="100" height="70"></a>
  <nav class="nav" id="nav" aria-label="Hoofdmenu">
    <div class="dd"><button type="button" aria-expanded="false">Sectoren</button><div class="menu">
      ${VERTICALS.map(v=>`<a href="${vUrl(v)}"${page===v.id?' class="active"':''}>${esc(v.short)}</a>`).join('')}
    </div></div>
    <div class="dd dd-cfo"><button type="button" aria-expanded="false">Diensten CFO</button><div class="menu">
      ${MENU_CFO.map(([t,u])=>`<a href="${L(u)}">${esc(t)}</a>`).join('')}
      <a class="mall" href="${L('diensten/')}">Alle diensten →</a>
    </div></div>
    <div class="dd dd-ceo"><button type="button" aria-expanded="false">Diensten CEO</button><div class="menu">
      ${MENU_CEO.map(([t,u])=>`<a href="${L(u)}">${esc(t)}</a>`).join('')}
      <a class="mall" href="${L('diensten/')}">Alle diensten →</a>
    </div></div>
    <a href="${L('klantcases/')}">Klantcases</a>
    <div class="dd"><button type="button" aria-expanded="false">Kennis</button><div class="menu">
      <a href="${L('whitepapers/')}">Whitepapers</a>
      <a href="${L('blog/')}">Blog</a>
      <a href="${L('kennisbank/')}">Kennisbank</a>
      <a href="${L('nieuws/cfo/')}">Nieuws voor de CFO</a>
      <a class="is-ceo" href="${L('nieuws/ceo/')}">Nieuws voor de CEO</a>
      <a href="${L('kennis/100-dagenchecklist-cfo/')}">100-dagenchecklist CFO</a>
      <a href="${L('kennis/100-dagenchecklist-ceo/')}">100-dagenchecklist CEO</a>
    </div></div>
    <a href="${L('ons-team/')}">Team</a>
    <a href="${L('contact/')}">Contact</a>
    <div class="hbtns"><a class="obtn" href="${L('chief-financial-officer/')}">CFO nodig?</a><span>of</span><a class="obtn obtn-ceo" href="${L('chief-executive-officer/')}">CEO nodig?</a></div>
  </nav>
  <button class="burger" id="burger" aria-label="Menu openen" aria-expanded="false" aria-controls="nav"><span></span></button>
</div></header>`;
}
const FI = {
  home:'<svg viewBox="0 0 24 24"><path d="M3 21V9l5-4 5 4v12H3zm2-2h2v-4h2v4h2v-9L8 7.5 5 10zM15 21V11h6v10z"/></svg>',
  phone:'<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z"/></svg>',
  mail:'<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zm2 2v.5l7 4.5 7-4.5V7zm0 2.9V17h14V9.9l-7 4.5z"/></svg>',
  kvk:'<svg viewBox="0 0 24 24"><path d="M3 6h7l2 2h9v11H3zm2 4v7h14v-7z"/></svg>',
  wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.2-.2-.5-.3z"/></svg>'
};
function footer(){
  return `
<footer class="ftr"><div class="wrap">
  <div class="cols">
    <div>
      <img class="lw" src="${L('assets/logo-cfo-ceo-wit.svg')}" alt="CFO &amp; CEO Capabel" width="160" height="112">
      <p style="color:#d0d0d0">CFO &amp; CEO Capabel helpt bedrijven en zorginstellingen met het verbeteren van de financiële gezondheid en toekomstbestendigheid door inzet van betrokken CFO's en CEO's, parttime en fulltime.</p>
      <a class="afspraak" href="${L('contact/')}">→ Maak een afspraak</a>
      <ul class="contactlist">
        <li>${FI.home}De Helling 6, 3911 VA Rhenen</li>
        <li>${FI.phone}<a href="tel:+31646978478">06-46978478</a></li>
        <li>${FI.mail}<a href="mailto:jan-willem.onink@cfocapabel.nl">jan-willem.onink@cfocapabel.nl</a></li>
        <li>${FI.kvk}KvK: 70258201</li>
      </ul>
    </div>
    <div><h2 class="fh">Sectoren</h2><ul>${VERTICALS.map(v=>`<li><a href="${vUrl(v)}">${esc(v.short)}</a></li>`).join('')}</ul>
</div>
    <div><h2 class="fh">Diensten CFO</h2><ul>${MENU_CFO.map(([t,u])=>`<li><a href="${L(u)}">${esc(t)}</a></li>`).join('')}<li><a href="${L('nieuws/cfo/')}">Nieuws voor de CFO</a></li></ul>
      <h2 class="fh" style="margin-top:26px">Diensten CEO</h2><ul>${MENU_CEO.map(([t,u])=>`<li><a href="${L(u)}">${esc(t)}</a></li>`).join('')}<li><a href="${L('nieuws/ceo/')}">Nieuws voor de CEO</a></li></ul></div>
    <div><h2 class="fh">Over ons</h2><ul>
      <li><a href="${L('ons-team/')}">Team</a></li><li><a href="${L('klantcases/')}">Klantcases</a></li><li><a href="${L('whitepapers/')}">Whitepapers</a></li><li><a href="${L('blog/')}">Blog</a></li><li><a href="${L('kennisbank/')}">Kennisbank</a></li><li><a href="${L('contact/')}">Contact</a></li><li><a href="${L('marketing/')}">Marketingmateriaal</a></li></ul>
      <a class="fli" href="https://www.linkedin.com/company/cfo-capabel/" target="_blank" rel="noopener" aria-label="CFO Capabel op LinkedIn">${ICONS.li}</a></div>
    <div><h2 class="fh">Whitepapers</h2><ul class="arrows">${WHITEPAPERS.map(w=>`<li style="border-color:#222"><a href="${L(w[1])}" style="color:#a7a7a7">${esc(w[0])}</a></li>`).join('')}</ul>
      <p style="margin-top:26px;display:flex;align-items:center;gap:14px;color:#d0d0d0">CFO &amp; CEO Capabel ondersteunt: <img src="${L('assets/mercyships.png')}" alt="Mercy Ships" style="height:52px;width:auto"></p></div>
  </div>
  <div class="bottom"><span>Copyright © ${new Date().getFullYear()} CFO &amp; CEO Capabel</span>
    <span><a href="${L('privacyverklaring/')}">Privacyverklaring</a> · <a href="${L('assets/files/Algemene-voorwaarden-CFO-Capabel-V251001.pdf')}">Algemene voorwaarden</a></span></div>
</div></footer>`;
}

function ctaBlock(v){
  const name = v ? v.lead : 'Jan-Willem Onink';
  const foto = v ? v.foto : 'jan-willem-onink';
  return `
<section class="cta" id="contact"><div class="wrap">
  <div>
    <h2>Verandering begint met een gesprek</h2>
    <p class="lead" style="margin-top:16px;opacity:.95">${v
      ? `Herkent u uw situatie? Neem contact op met ${esc(v.lead)}, ${esc(role(v).replace(/^D/,'d'))}, voor een vrijblijvende kennismaking.`
      : 'Weten wat een Capabele CFO of CEO voor uw onderneming kan betekenen? Neem contact op voor een vrijblijvende kennismaking. In geval van urgentie kunnen we meestal binnen twee weken iemand inzetten.'}</p>
    <p style="margin-top:22px"><a class="btn white" href="${L('contact/')}">Neem contact op</a></p>
  </div>
  <div class="contact">
    <img src="${L('assets/team/'+foto+'.jpg?v=3')}" alt="${esc(name)}" loading="lazy">
    <div><small style="color:var(--muted)">${v?esc(role(v)):'Uw eerste aanspreekpunt'}</small>
      <b style="display:block;font-size:1.15rem;margin:2px 0 6px">${esc(name)}</b>
      ${v ? (v.linkedin?`<a href="${v.linkedin}" target="_blank" rel="noopener">LinkedIn-profiel →</a>`:'') + `<a href="mailto:jan-willem.onink@cfocapabel.nl?subject=${encodeURIComponent('Kennismaking – '+v.short)}">Mail ons →</a>`
          : `<a href="tel:+31646978478">06-46978478</a><a href="mailto:jan-willem.onink@cfocapabel.nl">jan-willem.onink@cfocapabel.nl</a>`}
    </div>
  </div>
</div></section>`;
}

/* ---------- delen ---------- */
function shareBar(){
  const url = location.href.split('#')[0], t = document.title;
  const e = encodeURIComponent;
  return `<div class="share"><div class="wrap"><span>Deel deze pagina</span>
    <a class="sh li" href="https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}" target="_blank" rel="noopener">${ICONS.li} LinkedIn</a>
    <a class="sh wa" href="https://wa.me/?text=${e(t+' '+url)}" target="_blank" rel="noopener">${FI.wa} WhatsApp</a>
    <a class="sh ml" href="mailto:?subject=${e(t)}&body=${e(t+'\n\n'+url)}">${FI.mail} Mail</a>
  </div></div>`;
}

/* ---------- herbruikbare blokken ---------- */
const vCard = v => `
  <a class="vcard" href="${vUrl(v)}" aria-label="${esc(v.title)}: lees meer over deze sector en ${esc(v.lead)}">
    <div class="vico">${ICONS[v.icon]}</div>
    <h3>${esc(v.title)}</h3>
    <div class="sub">${esc(v.sub)}</div>
    <p>${esc(v.pitch)}</p>
    <div class="who"><img src="${L('assets/team/'+v.foto+'.jpg?v=3')}" alt="" loading="lazy"><b>${esc(v.lead)}</b><span>${esc(role(v))}</span></div>
    <span class="more" aria-hidden="true">Lees meer <svg viewBox="0 0 24 24"><path d="M13 5l7 7-7 7-1.4-1.4 4.6-4.6H4v-2h12.2l-4.6-4.6z"/></svg></span>
  </a>`;

const FUNCTIE = {'Peter Waterman':'Managing Partner','Jan-Willem Onink':'Commercieel directeur','Robert van de Graaf':'Partner Executive Search'};
const funcOf = n => FUNCTIE[n] || 'Executive Partner';
const teamGrid = () => TEAM.map(([n,f])=>{const v=leadOf(n);return `
    <a class="member" href="${L('ons-team/'+f+'/')}"><img src="${L('assets/team/'+f+'.jpg?v=3')}" alt="" loading="lazy"><b>${esc(n)}</b>${v?`<small>${esc(role(v))}</small>`:`<small class="ep">${esc(funcOf(n))}</small>`}</a>`}).join('');

function initVideos(){
  const pl = $('#player');
  if (pl) pl.addEventListener('click', function(){
    this.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/vvrA0Bx3Rmk?autoplay=1&rel=0" title="CFO &amp; CEO Capabel in 2 minuten" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    this.style.cursor='default';
  }, {once:true});
  document.querySelectorAll('.player.yt').forEach(b=>b.addEventListener('click', function(){
    this.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${this.dataset.yt}?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }, {once:true}));
}

function initNewsletter(){
  const nf = $('#nieuwsbrief-form');
  if (nf) nf.addEventListener('submit', e=>{
    e.preventDefault();
    const d = Object.fromEntries(new FormData(nf));
    const body = `Graag aanmelden voor de e-mailnieuwsbrief van CFO %26 CEO Capabel.%0D%0A%0D%0ANaam: ${encodeURIComponent(d.voornaam+' '+d.achternaam)}%0D%0ABedrijf: ${encodeURIComponent(d.bedrijf||'')}%0D%0AE-mail: ${encodeURIComponent(d.email)}`;
    window.location.href = `mailto:jan-willem.onink@cfocapabel.nl?subject=${encodeURIComponent('Aanmelding nieuwsbrief')}&body=${body}`;
    $('#nf-msg').textContent = 'Uw e-mailprogramma opent met een ingevulde aanmelding. Verstuur deze om de aanmelding af te ronden.';
  });
}

/* ---------- homepage ---------- */
function renderHome(){
  set('#vgrid', VERTICALS.map(vCard).join(''));
  set('#svc', DIENSTEN.map(d=>`
    <a class="svc-item" href="${L('dienst/'+d.slug+'/')}">${LINE[d.ico]}<h3>${esc(d.t)}</h3><p>${esc(d.p)}</p></a>`).join('')
    + `<a class="svc-item" href="${L('chief-financial-officer/')}">${LINE.head}<h3>Chief Financial Officer</h3><p>De financieel directeur die verder kijkt dan de cijfers en financiële regie brengt in tijden van verandering.</p></a>`
    + `<a class="svc-item is-ceo" href="${L('chief-executive-officer/')}">${LINE.knight}<h3>Chief Executive Officer</h3><p>De algemeen directeur die richting geeft en de organisatie in beweging krijgt, met een stevig financieel fundament.</p></a>`);
  set('#values', WAARDEN.map(w=>`<div>${LINE[w.ico]}<h3>${esc(w.t)}</h3><p>${esc(w.p)}</p></div>`).join(''));
  set('#cases', CASES.map(c=>`
    <a class="case" href="${L(c.url)}">
      <div class="lg"><img src="${L('assets/cases/'+c.logo)}" alt="" loading="lazy"></div>
      <h3>${esc(c.t)}</h3><p>${esc(c.p)}</p><span class="link" style="align-self:flex-start">Bekijk klantcase</span></a>`).join(''));
  set('#team-grid', teamGrid());
  set('#wp', WHITEPAPERS.map(w=>`<li><a href="${L(w[1])}">${esc(w[0])}</a></li>`).join(''));
  set('#blog', BLOGS.map(w=>`<li><a href="${L(w[1])}">${esc(w[0])}</a></li>`).join(''));
  set('#logos', '<div class="track">' + [...KLANTLOGO, ...KLANTLOGO].map(f=>`<img src="${L('assets/klanten/'+f)}" alt="" loading="lazy">`).join('') + '</div>');
  set('#cta', ctaBlock());
}

/* ---------- verticalpagina ---------- */
function renderVertical(id){
  const v = VERTICALS.find(x=>x.id===id); if(!v) return;
  set('#vpage', `
<section class="vhero"><div class="wrap">
  <div class="crumbs"><a href="${L('')}">Home</a> › <a href="${L('#verticals')}">Sectoren</a> › ${esc(v.short)}</div>
  <div class="grid">
    <div>
      <div class="head"><div class="vico">${ICONS[v.icon]}</div><span class="kicker" style="margin:0">Sector</span></div>
      <h1>${esc(v.title)}</h1>
      <p class="sub" style="margin:10px 0 20px">${esc(v.sub)}</p>
      <p class="lead">${esc(v.intro)}</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><a class="btn" href="#scan">Doe de quickscan</a><a class="btn outline" href="#contact">Plan een kennismaking</a></div>
    </div>
    <div class="lead-card">
      <img src="${L('assets/team/'+v.foto+'.jpg?v=3')}" alt="${esc(v.lead)}">
      <small>${esc(role(v))}</small>
      <b>${esc(v.lead)}</b>
      ${v.linkedin?`<a class="li" href="${v.linkedin}" target="_blank" rel="noopener">${ICONS.li} LinkedIn-profiel</a>`:''}
      <p style="margin:10px 0 0"><a href="${L('ons-team/'+v.foto+'/')}" style="font-size:.9rem">Bekijk profiel →</a></p>
    </div>
  </div>
</div></section>

<section class="sec"><div class="wrap vbody">
  <div>
    <div class="block"><h2>Herkenbare momenten</h2><ul class="ticks">${v.momenten.map(m=>`<li>${esc(m)}</li>`).join('')}</ul></div>
    <div class="block"><h2>Wat wij inzetten</h2><div class="tags">${v.diensten.map(([t,s])=>`<a class="tag" href="${L('dienst/'+s+'/')}">${esc(t)}</a>`).join('')}</div></div>
    <div class="block"><h2>Kennis &amp; tools <small style="font-size:.9rem;font-weight:400;color:var(--muted)">– in ontwikkeling</small></h2>
      <div class="ideas">${v.ideas.map(i=>`<div class="idea"><div class="k">${esc(i.k)}${i.u?'<span class="nu">Nu beschikbaar</span>':''}</div>${i.u?`<a class="t" href="${L(i.u)}">${esc(i.t)} →</a>`:`<div class="t">${esc(i.t)}</div>`}<p>${esc(i.p)}</p></div>`).join('')}</div>
      <p style="margin-top:16px;font-size:.92rem">Op de hoogte blijven? <a href="mailto:jan-willem.onink@cfocapabel.nl?subject=${encodeURIComponent('Houd mij op de hoogte – '+v.short)}">Laat het ons weten</a>.</p></div>
  </div>
  <div>
    ${v.img?`<img class="vimg" src="${L(v.img)}" alt="Partner van CFO &amp; CEO Capabel op de werkvloer" loading="lazy">`:''}
    <div class="scan" id="scan">
      <h2 id="scan-h">Quickscan: is dit uw situatie?</h2>
      <p class="note">5 vragen, 30 seconden. Uw antwoorden worden niet opgeslagen of verstuurd.</p>
      ${v.scan.map((q,i)=>`<div class="q"><span id="q${i}">${esc(q)}</span><div class="yn" role="group" aria-labelledby="q${i}" data-i="${i}"><button type="button" data-a="1" aria-pressed="false">Ja</button><button type="button" data-a="0" aria-pressed="false">Nee</button></div></div>`).join('')}
      <div class="result" aria-live="polite"><b class="rt"></b><div class="meter"><i></i></div><div class="rp"></div>
        <a class="btn" style="margin-top:14px" href="#contact">Spreek ${esc(v.lead.split(' ')[0])}</a></div>
    </div>
  </div>
</div></section>

<section class="sec light"><div class="wrap">
  <div class="head2"><h2>Andere sectoren</h2><p>Elke sector heeft een eigen team en een eigen directeur.</p></div>
  <div class="others">${VERTICALS.filter(x=>x.id!==v.id).map(vCard).join('')}</div>
</div></section>
<div id="share"></div>
${ctaBlock(v)}`);
  document.title = `${v.title} | CFO & CEO Capabel`;

  const scan = $('#scan'); const ans = {};
  scan.addEventListener('click', e=>{
    const b = e.target.closest('button[data-a]'); if(!b) return;
    const grp = b.parentElement, i = +grp.dataset.i;
    grp.querySelectorAll('button').forEach(x=>{x.classList.toggle('on', x===b); x.setAttribute('aria-pressed', x===b);});
    let a = +b.dataset.a; if (v.invert && v.invert.includes(i)) a = 1-a;
    ans[i] = a;
    const n = Object.keys(ans).length, score = Object.values(ans).reduce((s,x)=>s+x,0);
    const res = scan.querySelector('.result');
    if (n < v.scan.length) { res.classList.remove('show'); return; }
    res.classList.add('show');
    res.querySelector('.meter i').style.width = (score/v.scan.length*100)+'%';
    const [t,p] = score>=4 ? ['Hoge urgentie','Er spelen meerdere signalen tegelijk. Een kort gesprek met een partner die dit vaker heeft gedaan, helpt om de prioriteiten scherp te krijgen.']
      : score>=2 ? ['Aandacht gewenst','Er zijn duidelijke aanknopingspunten. Een parttime CFO of CEO brengt hier vaak snel overzicht en richting.']
      : ['Weinig signalen','Op dit moment lijkt er weinig acuut te spelen. Houd de checkpunten periodiek in de gaten.'];
    res.querySelector('.rt').textContent = `${t} (${score} van ${v.scan.length})`;
    res.querySelector('.rp').textContent = p;
  });
}

/* ---------- contentpagina's ---------- */
function renderContent(){
  set('#team-grid', teamGrid());
  const cv = $('#cv-role');
  if (cv) { const v = leadOf(cv.dataset.name); cv.innerHTML = v ? `<p class="lead" style="margin-top:8px"><a href="${vUrl(v)}">${esc(role(v))}</a></p>` : `<p class="lead" style="margin-top:8px;color:var(--grey)">${esc(funcOf(cv.dataset.name))}</p>`; }
  set('#cta', ctaBlock());
}

/* ---------- init ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  set('#site-header', header());
  set('#site-footer', footer());
  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', ()=>{ const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  nav.addEventListener('click', e=>{ if(e.target.tagName==='A') nav.classList.remove('open'); });
  const page = document.body.dataset.page;
  if (page === 'home') renderHome(); else if (page === 'content') renderContent(); else renderVertical(page);
  // deelknoppen op elke pagina
  if (!$('#share')) { const c = $('#cta'); const d = document.createElement('div'); d.id='share'; if (c) c.before(d); else $('main').append(d); }
  set('#share', shareBar());
  initVideos(); initNewsletter(); initA11y();
});

function initA11y(){
  const main = $('main'); if (main) { if (!main.id) main.id = 'main'; main.setAttribute('tabindex','-1'); const sk = $('.skip'); if (sk) sk.setAttribute('href', '#'+main.id); }
  // uitklapmenu's: klikken, Escape en buiten klikken
  const dds = [...document.querySelectorAll('.dd')];
  const close = (except) => dds.forEach(d=>{ if(d!==except){ d.classList.remove('open'); d.querySelector('button').setAttribute('aria-expanded','false'); }});
  dds.forEach(d=>{ const b = d.querySelector('button');
    b.addEventListener('click', e=>{ e.stopPropagation(); const o = !d.classList.contains('open'); close(d); d.classList.toggle('open', o); b.setAttribute('aria-expanded', o); });
    d.addEventListener('focusout', e=>{ if(!d.contains(e.relatedTarget)){ d.classList.remove('open'); b.setAttribute('aria-expanded','false'); }});
  });
  document.addEventListener('click', ()=>close());
  document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ const open = dds.find(d=>d.classList.contains('open')); close(); if(open) open.querySelector('button').focus();
    const nav=$('#nav'), bg=$('#burger'); if(nav && nav.classList.contains('open')){ nav.classList.remove('open'); bg.setAttribute('aria-expanded','false'); bg.setAttribute('aria-label','Menu openen'); bg.focus(); } }});
  const bg = $('#burger'); if (bg) bg.addEventListener('click', ()=> bg.setAttribute('aria-label', bg.getAttribute('aria-expanded')==='true' ? 'Menu sluiten' : 'Menu openen'));
  // links die een nieuw venster openen
  document.querySelectorAll('a[target="_blank"]').forEach(a=>{ if(!a.querySelector('.sr-only')) a.insertAdjacentHTML('beforeend','<span class="sr-only"> (opent in een nieuw venster)</span>'); });
  // zijkolom op lange contentpagina's
  const kind = document.body.dataset.kind;
  const prose = document.querySelector('section.sec > .wrap > .prose');
  if (prose && ['page','post','dienst','klantcase','whitepaper'].includes(kind) && !prose.closest('.cgrid')) {
    const g = document.createElement('div'); g.className = 'cgrid';
    prose.before(g); g.append(prose);
    g.insertAdjacentHTML('beforeend', `<aside class="cside" aria-label="Contact en snelle links">
      <div class="ccard"><img src="${L('assets/team/jan-willem-onink.jpg')}" alt="" width="72" height="72">
        <p class="k">Direct contact</p><b>Jan-Willem Onink</b><span>Commercieel directeur</span>
        <a href="tel:+31646978478">${FI.phone} 06-46978478</a>
        <a href="mailto:jan-willem.onink@cfocapabel.nl">${FI.mail} Mail Jan-Willem</a>
        <a class="btn" href="${L('contact/')}">Plan een kennismaking</a></div>
      <nav class="cnav" aria-label="Wat zoekt u?"><p class="k">Wat zoekt u?</p>
        <a class="is-cfo" href="${L('chief-financial-officer/')}">Een CFO (financieel directeur)</a>
        <a class="is-ceo" href="${L('chief-executive-officer/')}">Een CEO (algemeen directeur)</a>
        <a href="${L('diensten/')}">Alle diensten</a>
        <a href="${L('klantcases/')}">Klantcases</a></nav>
    </aside>`);
  }
}
