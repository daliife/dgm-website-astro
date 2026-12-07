/**
 * Catalan translations — flat Record<key, string>.
 * Keys use dot notation mirroring the cv.json structure + a "ui." namespace for static strings.
 * Loaded client-side by LanguageToggle.astro and applied to [data-i18n] elements.
 */
import type { I18nKey } from "./en";

export const CA: Record<I18nKey, string> = {
  // ── Navigation ────────────────────────────────────────────────────────────
  "ui.nav.about": "Sobre mi",
  "ui.nav.projects": "Projectes",
  "ui.nav.experience": "Experiència",
  "ui.nav.contact": "Contacte",

  // ── Home page ─────────────────────────────────────────────────────────────
  "ui.home.cta": "Contacta'm",
  "ui.home.cta.work": "Explora els meus projectes",
  "ui.home.typewriter.0": "Desenvolupador frontend",
  "ui.home.typewriter.1": "Enginyer de software",
  "ui.home.typewriter.2": "Clarinetista",
  "ui.home.typewriter.3": "Amant de la muntanya",
  "ui.nextup": "Explora també",
  "ui.nextup.aria": "Pàgines relacionades",
  "ui.nextup.about": "Sobre mi",
  "ui.nextup.experience": "La meva experiència",
  "ui.nextup.projects": "Els meus projectes",
  "ui.nextup.contact": "Contacte",

  // ── Page headings ─────────────────────────────────────────────────────────
  "ui.page.about": "Sobre mi",
  "ui.page.experience": "Experiència",
  "ui.page.projects": "Projectes",
  "ui.page.contact": "Contacte",

  // ── SEO meta (SSR default locale strings for <title> / description) ───────
  "ui.meta.portfolio": "Portfoli",
  "ui.meta.defaultDescription":
    "Portfoli personal de David Gimeno Mañé — Desenvolupador Frontend a Barcelona.",
  "ui.meta.about.description":
    "Sobre David Gimeno Mañé — Desenvolupador Frontend a Barcelona. Trajectòria, habilitats i experiència.",
  "ui.meta.experience.description":
    "Experiència professional de David Gimeno Mañé — Desenvolupador Frontend a Barcelona.",
  "ui.meta.projects.description":
    "Projectes web de David Gimeno Mañé — Desenvolupador Frontend a Barcelona.",
  "ui.meta.projects.listName": "Projectes",
  "ui.meta.contact.description":
    "Contacta amb David Gimeno Mañé — Desenvolupador Frontend a Barcelona.",
  "ui.meta.404.title": "404 — Pàgina no trobada",

  // ── Projects categories ─────────────────────────────────────────────────────
  "ui.projects.category.professional": "Professional",
  "ui.projects.category.personal": "Personal",
  "ui.projects.category.academic": "Acadèmic",
  "ui.projects.back": "Tots els projectes",
  "ui.projects.visit": "Visita el projecte",
  "ui.projects.github": "Veure a GitHub",
  "ui.projects.tech": "Tecnologies",
  "ui.projects.highlights": "Destacats",
  "ui.projects.prev": "Anterior",
  "ui.projects.next": "Següent",
  "ui.a11y.projectNav": "Navegació entre projectes",
  "ui.a11y.breadcrumb": "Fil d'Ariadna",

  // ── About section headings ────────────────────────────────────────────────
  "ui.about.summary": "Resum",
  "ui.about.skills": "Habilitats",
  "ui.about.languages": "Idiomes",
  "ui.about.education": "Formació",
  "ui.about.certificates": "Certificats",
  "ui.about.printcv": "Imprimir CV",
  "ui.about.stats": "En xifres",
  "ui.about.stats.years": "Anys d'experiència",
  "ui.about.stats.projects": "Projectes",
  "ui.about.stats.technologies": "Tecnologies",
  "ui.about.experience": "Experiència", // print-only
  "ui.experience.expand": "Mostrar els detalls",
  "ui.experience.collapse": "Amagar els detalls",

  // ── Cookie consent ──────────────────────────────────────────────────────────
  "ui.cookies.message":
    "Aquest lloc recull estadístiques anònimes per millorar l'experiència.",
  "ui.cookies.learnmore": "Més informació",
  "ui.cookies.accept": "Acceptar",
  "ui.cookies.reject": "Rebutjar",

  // ── Accessibility ──────────────────────────────────────────────────────────
  "ui.a11y.opensNewTab": "(s'obre en una pestanya nova)",
  "ui.a11y.cookieNotice": "Avís de cookies",
  "ui.a11y.skipToContent": "Salta al contingut principal",
  "ui.a11y.portraitOf": "Retrat de",
  "ui.a11y.theme.toDark": "Canviar al mode fosc",
  "ui.a11y.theme.toLight": "Canviar al mode clar",
  "ui.a11y.nav.main": "Navegació principal",
  "ui.a11y.nav.home": "Inici",
  "ui.a11y.nav.openMenu": "Obrir menú de navegació",
  "ui.a11y.nav.closeMenu": "Tancar menú de navegació",
  "ui.a11y.nav.mobileMenu": "Menú de navegació",
  "ui.a11y.lang.select": "Seleccionar idioma",
  "ui.a11y.lang.listbox": "Idioma",
  "ui.a11y.footer.social": "Enllaços socials del peu",

  // ── Footer ───────────────────────────────────────────────────────────────────
  "ui.footer.privacy": "Privacitat",
  "ui.footer.builtWith": "Fet amb",
  "ui.footer.cycle.0": "amor ♥",
  "ui.footer.cycle.1": "Astro 🚀",
  "ui.footer.cycle.2": "IA ✦",
  "ui.footer.network.email": "Correu",
  // ── Dates ──────────────────────────────────────────────────────────────────
  "ui.date.present": "Actualitat",
  // ── Privacy page ─────────────────────────────────────────────────────────────
  "ui.page.privacy": "Privacitat",
  "ui.privacy.intro.before": "Aquest lloc utilitza ",
  "ui.privacy.intro.after":
    ", una eina d'estadístiques de codi obert que respecta la privacitat. No fa servir galetes ni recull dades personals.",
  "ui.privacy.collected.title": "Què recopilem",
  "ui.privacy.collected.0": "Pàgines vistes i recorregut pel web",
  "ui.privacy.collected.1": "Pàgina de procedència",
  "ui.privacy.collected.2": "Navegador i sistema operatiu, sense detall",
  "ui.privacy.collected.3":
    "Tipus de dispositiu (escriptori / mòbil / tauleta)",
  "ui.privacy.collected.4": "País (aproximat, basat en IP anonimitzada)",
  "ui.privacy.collected.5":
    "Idioma del web i mode clar o fosc (en entrar i quan es canvia)",
  "ui.privacy.notcollected.title": "Què NO recopilem",
  "ui.privacy.notcollected.0": "Sense galetes ni identificadors persistents",
  "ui.privacy.notcollected.1": "Sense dades personals (nom, correu, etc.)",
  "ui.privacy.notcollected.2": "Sense emmagatzematge d'adreça IP",
  "ui.privacy.notcollected.3": "Sense rastreig entre webs",
  "ui.privacy.notcollected.4": "Sense venda de dades a tercers",
  "ui.privacy.moreinfo": "Més detalls a",
  "ui.privacy.consent":
    "Les estadístiques només es carreguen si acceptes l'avís. Si el rebutges, el web funciona igual i no carrega Umami.",

  // ── Contact ───────────────────────────────────────────────────────────────
  "ui.contact.intro":
    "Estic obert a projectes i col·laboracions. Escriu-me quan vulguis: normalment responc en menys de 24 hores.",
  "ui.contact.network.email": "Correu electrònic",
  "ui.contact.network.linkedin": "LinkedIn",
  "ui.contact.network.github": "GitHub",
  "ui.contact.copy": "Copia el correu",
  "ui.contact.copied": "Copiat",

  // ── Basics ───────────────────────────────────────────────────────────────
  "basics.label": "Desenvolupador Frontend",
  "basics.location": "Barcelona · Catalunya",
  "basics.summary.0":
    "Sóc desenvolupador frontend i faig interfícies netes i ben pensades: des dels components reutilitzables fins als detalls que l'usuari nota. M'importa que l'experiència funcioni bé i que sigui agradable de fer servir.",
  "basics.summary.1":
    "M'adapto de pressa i no perdo la curiositat: segueixo les tendències del sector, les eines noves i com la IA està canviant la manera de programar.",
  "basics.summary.2":
    "A més del frontend, treballo amb Unity en projectes interactius i modelo en 3D. Aquest bagatge m'ajuda quan un producte barreja disciplines.",

  // ── Work experience ───────────────────────────────────────────────────────
  "work.0.position": "Expert Engineer",
  "work.0.highlights.0":
    "Nou producte Role-Play que integra SCAI (WebSockets) i AI Factory (models de llenguatge per puntuar).",

  "work.1.position": "Lead Engineer",
  "work.1.highlights.0":
    "Components i widgets per a Syntphony Learning Tech (PHP, Moodle, HTML, JavaScript).",
  "work.1.highlights.1":
    "Funcionalitats al portal d'administració de Syntphony Immersive Experiences, amb inici de sessió per OTP.",
  "work.1.highlights.2":
    "Versió web de Syntphony Immersive Experiences amb WebGL i Unity.",
  "work.1.highlights.3":
    "Documentació de Syntphony Immersive Experiences (Nextra, MD/MDX).",
  "work.1.highlights.4":
    "Migració del design system del portal Syntphony Immersive Experiences.",
  "work.1.highlights.5":
    "Manteniment i optimització dels pipelines CI/CD de frontend: tests E2E, tests unitaris i temps de compilació.",

  "work.2.position": "Engineer",
  "work.2.highlights.0":
    "Noves funcionalitats per a l'app mòbil eCliente d'Allianz.",
  "work.2.highlights.1":
    "Curs de fonaments d'Angular per als equips d'Allianz.",
  "work.2.highlights.2":
    "Fluxos d'assegurances XL amb Angular 12, correcció d'errors i refactorització de components (MAPFRE).",
  "work.2.highlights.3":
    "Migració d'estils i funcionalitats del portal Servihabitat amb Liferay (CaixaBank).",
  "work.2.highlights.4":
    "Widget de calendari com a portlet Liferay (Educaixa/CaixaBank).",
  "work.2.highlights.5":
    "Aplicacions per a propostes comercials (RFP), amb demos potents en Angular 9 (SEAT i Orange).",
  "work.2.highlights.6": "Design system amb Storybook i Stencil.",
  "work.2.highlights.7":
    "Prova de concepte: exportació de design tokens de Figma a un design system.",

  "work.3.position": "Junior Engineer",
  "work.3.highlights.0":
    "Components web reutilitzables amb Angular 8 (Allianz).",
  "work.3.highlights.1":
    "Investigació i proves de concepte per al departament Phygital.",
  "work.3.highlights.2":
    "Aplicacions de formació en RV amb Unity per al projecte USIX 2.0 al sector industrial.",
  "work.3.highlights.3":
    "Configurador de cotxes Casa SEAT amb Adobe Experience Manager (SEAT: CODE).",

  "work.4.position": "Docent",
  "work.4.summary":
    "Docència d'Introducció a Unreal Engine al Màster en Desenvolupament Avançat de Videojocs de La Salle Campus Barcelona.",

  "work.5.position": "Pràctiques",
  "work.5.summary":
    "App de RV (PhygitApp) per mostrar experiències phygital en banca i atenció al client.",

  "work.6.position": "Programador Multimèdia",
  "work.6.summary":
    "Simulació del HUD i les pantalles de la cabina digital d'un vehicle nou de SEAT.",

  "work.7.position": "IT Helpdesk",
  "work.7.highlights.0":
    "Resolució d'incidències informàtiques a les oficines de Wanup.",
  "work.7.highlights.1": "Documentació per als equips de Sistemes i Helpdesk.",
  "work.7.highlights.2":
    "Gestió de l'inventari i els subministraments de maquinari d'oficina.",

  "work.8.position": "Pràctiques",
  "work.8.highlights.0": "Nous exercicis d'aprenentatge per als estudiants.",
  "work.8.highlights.1": "Suport a la docència de l'assignatura d'Animació 1.",
  "work.8.highlights.2":
    "Suport a les jornades de portes obertes: visites als laboratoris, preguntes i informació per a futurs estudiants.",
  "work.8.highlights.3": "Gestió del material i la logística dels laboratoris.",

  // ── Projects ──────────────────────────────────────────────────────────────
  "projects.0.description":
    "Consola meteorològica LCARS (TNG) per a una estació a Cabacés",
  "projects.0.longDescription":
    "El temps d'una estació meteorològica de pati a Cabacés (Priorat), amb l'aspecte d'una consola d'operacions LCARS de Star Trek TNG a pantalla completa. Condicions en directe, previsió i històric de Weather Underground (amb alternativa a Open-Meteo), textos en català, castellà i anglès, i unitats mètriques o imperials. Lloc estàtic amb Astro, TypeScript i una interfície LCARS feta a mida. És un projecte de fan, sense cap vincle amb Paramount ni Weather Underground.",
  "projects.1.description":
    "Visualitzador 3D interactiu d'eclipsis solars i lunars",
  "projects.1.longDescription":
    "Visualitzador 3D interactiu d'eclipsis solars i lunars. Les distàncies i les mides surten a escala d'aula perquè es vegi la inclinació orbital de 5° de la Lluna, amb una opció per passar a l'escala real. Fet amb React, TypeScript, Three.js i React Three Fiber. S'obre aturat a l'eclipsi solar total del 12 d'agost de 2026, amb la interfície en anglès i català.",
  "projects.2.description": "Web per a un estudi de moviment Seitai i katsugen",
  "projects.2.longDescription":
    "Web de màrqueting per a Estudi Seitai, un estudi de moviment Seitai i katsugen a Catalunya. Lloc estàtic i ràpid amb Astro, TypeScript i Tailwind. Explica la pràctica, els espais i el contacte en català, amb un to tranquil que encaixa amb la marca.",
  "projects.3.description":
    "Pila 3D de fotogrames de vídeo que es pot orbitar per veure els rastres de moviment",
  "projects.3.longDescription":
    "Demo didàctica en WebGL que agafa un clip curt, en mostra 72 fotogrames i els apila a l'espai, de manera que el temps queda al costat de l'amplada i l'alçada. El pla brillant és el fotograma actual; els plans més tènues i el control de separació obren el volum fins que els camins dels píxels es llegeixen com a rastres de moviment. Feta amb Vite, TypeScript, Three.js i GLSL a mida, amb tres clips de mostra i controls per orbitar, avançar, reproduir i reiniciar la vista.",
  "projects.4.description":
    "Pàgina interactiva amb tres minijocs en Canvas (SEAT)",
  "projects.4.longDescription":
    "Proposta interactiva per a SEAT amb Angular i Canvas. Qui la visita recorre la marca amb tres minijocs, en comptes d'una presentació estàtica.",
  "projects.5.description":
    "Pàgina interactiva amb una cronologia de marca (SEAT)",
  "projects.5.longDescription":
    "Cronologia de marca per a SEAT per recórrer cotxes icònics i moments de la història. La interfície, en Angular i TypeScript, explica la línia del temps pas a pas, no com un arxiu quiet.",
  "projects.6.description":
    "Pàgina promocional amb un minijoc de cartes (Orange)",
  "projects.6.longDescription":
    "Pàgina promocional per a Orange amb un minijoc de cartes. Feta amb Angular, TypeScript i animacions Lottie, converteix una proposta comercial en una història interactiva sobre serveis pensats per a qui els fa servir.",
  "projects.7.description":
    "App de recomanació de TV per a Samsung Smart TV (Tizen Studio)",
  "projects.7.longDescription":
    "Recomanador pensat per a Samsung Smart TV (Tizen). La interfície, en JavaScript i còmoda amb el comandament, serveix per triar pel·lícules i sèries des del sofà.",
  "projects.8.description":
    "Prototip de videojoc desenvolupat amb Unreal Engine 4",
  "projects.8.longDescription":
    "Prototip acadèmic de curses amb Unreal Engine 4 i la lògica de joc en C++. Treballa com se sent el vehicle, el ritme del circuit i el HUD en un canyó de ciència-ficció. És una mostra jugable, no un joc comercial acabat.",
  "projects.9.description": "Minijoc senzill de minigolf fet amb Unity",
  "projects.9.longDescription":
    "Minijoc senzill de minigolf fet amb Unity, C# i HLSL. Nivells curts, tirs arrossegant el ratolí i un estil low-poly alegre. Publicat a itch.io per fer una partida ràpida.",
  "projects.10.description":
    "Graella filtrable d'elements amb Isotope (Endesa)",
  "projects.10.longDescription":
    "Graella filtrable per a Endesa amb Isotope, jQuery i Handlebars. Es poden ordenar i explorar valors marcats per colors en un tauler pensat per ensenyar-lo al client.",
  "projects.11.description":
    "Efectes de postprocessat en temps real amb fragment shaders i ImGui",
  "projects.11.longDescription":
    "Laboratori d'efectes d'imatge en temps real amb C++ i GLSL, i controls amb ImGui. S'hi poden activar correcció de color, posterització, dithering i pixelat sobre una escena 3D per veure com s'encadenen.",
  "projects.0.highlights.0":
    "Consola LCARS TNG a pantalla completa per al temps de Cabacés",
  "projects.0.highlights.1":
    "Astro i TypeScript amb una interfície LCARS a mida",
  "projects.0.highlights.2":
    "Captures en directe amb CA / ES / EN i unitats mètriques o imperials",
  "projects.1.highlights.0":
    "Visualitzador 3D interactiu d'eclipsis solars i lunars",
  "projects.1.highlights.1":
    "Escala d'aula vs escala real, amb controls d'òrbita i càmera",
  "projects.1.highlights.2":
    "React + TypeScript + Three.js (React Three Fiber)",
  "projects.2.highlights.0":
    "Web de màrqueting per a un estudi de moviment Seitai i katsugen",
  "projects.2.highlights.1":
    "Lloc estàtic fet amb Astro, TypeScript i Tailwind CSS",
  "projects.2.highlights.2": "En producció a estudiseitai.cat",
  "projects.3.highlights.0":
    "Clip curt apilat en 3D perquè el temps sigui un eix espacial",
  "projects.3.highlights.1":
    "Orbita, avança i reprodueix per llegir els rastres de moviment",
  "projects.3.highlights.2": "Vite + TypeScript + Three.js amb GLSL a mida",
  "projects.4.highlights.0":
    "Pàgina interactiva de proposta amb tres minijocs en Canvas per a SEAT",
  "projects.4.highlights.1": "Frontend amb Angular i TypeScript",
  "projects.4.highlights.2": "Demo per ensenyar una proposta al client",
  "projects.5.highlights.0": "Cronologia interactiva de marca per a SEAT",
  "projects.5.highlights.1": "Interfície amb Angular i TypeScript",
  "projects.5.highlights.2":
    "Navegació narrativa de moments històrics de la marca",
  "projects.6.highlights.0":
    "Pàgina promocional amb un minijoc de cartes per a Orange",
  "projects.6.highlights.1": "Angular i TypeScript amb animacions Lottie",
  "projects.6.highlights.2": "Demo per ensenyar una proposta al client",
  "projects.7.highlights.0":
    "App de recomanació de TV per a Samsung Smart TV (Tizen)",
  "projects.7.highlights.1": "Feta amb JavaScript, HTML i CSS",
  "projects.7.highlights.2":
    "Projecte acadèmic pensat per veure'l des del sofà",
  "projects.8.highlights.0":
    "Prototip de videojoc de curses amb Unreal Engine 4",
  "projects.8.highlights.1": "Mecàniques de joc i sistemes en C++",
  "projects.8.highlights.2":
    "Prototip acadèmic per provar com se sent el cotxe i el ritme del circuit",
  "projects.9.highlights.0": "Minijoc senzill de minigolf amb Unity",
  "projects.9.highlights.1": "Gameplay i shaders amb C# i HLSL",
  "projects.9.highlights.2": "Publicat a itch.io",
  "projects.10.highlights.0":
    "Graella filtrable de productes/elements per a Endesa",
  "projects.10.highlights.1": "Layout amb Isotope, jQuery i Handlebars",
  "projects.10.highlights.2":
    "Encarregat pel client, pensat per navegar i filtrar",
  "projects.11.highlights.0":
    "Efectes de postprocessat en temps real amb fragment shaders",
  "projects.11.highlights.1": "C++ i GLSL amb controls ImGui",
  "projects.11.highlights.2":
    "Estudi acadèmic de com s'encadenen els efectes d'imatge",

  // ── Education ─────────────────────────────────────────────────────────────
  "education.0.studyType": "Màster en Desenvolupament Avançat de Videojocs",
  "education.0.area": "Desenvolupament de Videojocs",
  "education.1.studyType": "Grau en Enginyeria Multimèdia",
  "education.1.area": "Enginyeria Multimèdia",
  "education.2.studyType": "CFGS en Realització en So",
  "education.2.area": "Enginyeria de So",

  // ── Skills ────────────────────────────────────────────────────────────────
  "skills.0.name": "Desenvolupament Web",
  "skills.0.level": "Expert",
  "skills.1.name": "Frameworks",
  "skills.1.level": "Expert",
  "skills.2.name": "Eines i DevOps",
  "skills.2.level": "Avançat",
  "skills.3.name": "3D i Interactius",
  "skills.3.level": "Avançat",
  "skills.4.name": "Integració d'IA",
  "skills.4.level": "Intermedi",

  // ── Languages ─────────────────────────────────────────────────────────────
  "languages.0.language": "Català",
  "languages.0.fluency": "Llengua materna",
  "languages.1.language": "Castellà",
  "languages.1.fluency": "Llengua materna",
  "languages.2.language": "Anglès",
  "languages.2.fluency": "Competència professional",

  // ── Certificates ──────────────────────────────────────────────────────────
  "certificates.0.name": "Certificat Cambridge d'anglès avançat (CAE)",
  "certificates.1.name": "CCNA Routing and Switching: Introducció a les xarxes",
  "certificates.2.name": "ATC (3ds Max)",

  // ── 404 page ───────────────────────────────────────────────────────────────
  "ui.404.message": "Pàgina no trobada",
  "ui.404.nav.aria": "Navegació ràpida",
  "ui.404.back": "← Tornar a l'inici",
  "ui.404.hint": "Juga amb el 404",
};
