// Textos legals de l'app (23/11/2026 · revisats el 15/12/2026).
//
// ⚠️ ESBORRANY: redactat a partir del que l'app recull DE VERITAT avui (onboarding,
// Supabase Auth, dades sincronitzades al compte, rànquings i Torns, gimnasos amb ubicació
// opcional, correus de Resend). Abans de publicar l'app:
//   1. ✅ Titular posat el 18/12/2026. NIF i adreça (LSSI) s'afegiran si l'app passa a ser de pagament (Pau).
//   2. Que ho revisi algú que en sàpiga (RGPD / LOPDGDD / LSSI).
//   3. Si l'app comença a recollir alguna dada nova, afegir-la aquí.
//   4. Comprovar la REGIÓ del projecte de Supabase (Settings → General): el text diu UE.
// La mateixa política s'ha de publicar a opovers.com/privacitat (Google Play demana una URL).

import { BRAND_NAME } from '@/core/config';

export type LegalDoc = 'avis' | 'privacitat' | 'termes' | 'cookies';

export type LegalSection = { title?: string; body: string[] };
export type LegalText = { title: string; updated: string; sections: LegalSection[] };

const UPDATED = '18 de desembre de 2026';

const RESPONSABLE = 'Pau Valdepeñas Pujol';
const CONTACTE = 'hola@opovers.com';

export const LEGAL_TEXTS: Record<LegalDoc, LegalText> = {
  avis: {
    title: 'Avís legal',
    updated: UPDATED,
    sections: [
      {
        title: 'Titular',
        body: [
          `${BRAND_NAME} és una aplicació per preparar oposicions. ${BRAND_NAME} és un projecte de ${RESPONSABLE}, que n'és el titular. Contacte: ${CONTACTE}.`,
        ],
      },
      {
        title: 'Objecte',
        body: [
          "L'app ofereix eines per fer el seguiment de l'estudi i de l'entrenament físic: tests de pràctica, simulacres, temari, registre d'hores i registre de marques de les proves físiques.",
        ],
      },
      {
        title: 'Sense vinculació oficial',
        body: [
          `${BRAND_NAME} no té cap relació amb la Generalitat de Catalunya, amb el cos de Bombers ni amb cap tribunal d'oposicions. Les preguntes, el temari i les notes que dona l'app són material de pràctica: no garanteixen cap resultat a l'examen. La informació oficial és la que publica la Generalitat: la convocatòria 81/26 (https://tramits.gencat.cat, tràmit 24688) i el DOGC (https://dogc.gencat.cat).`,
        ],
      },
      {
        title: 'Propietat intel·lectual',
        body: [
          `Els textos, les preguntes, el disseny i el logotip d'${BRAND_NAME} són del titular. Els textos legals i normatius que s'hi citen són de domini públic. No es permet copiar ni distribuir el contingut de l'app sense permís.`,
        ],
      },
      {
        title: 'Responsabilitat',
        body: [
          "Es procura que el contingut sigui correcte i estigui al dia, però pot contenir errors. Si en trobes un, pots valorar la pregunta a la mateixa app o escriure a " + CONTACTE + '.',
        ],
      },
    ],
  },

  privacitat: {
    title: 'Política de privacitat',
    updated: UPDATED,
    sections: [
      {
        title: 'Qui tracta les teves dades',
        body: [
          `${BRAND_NAME}, un projecte de ${RESPONSABLE}. Per a qualsevol qüestió sobre les teves dades: ${CONTACTE}.`,
        ],
      },
      {
        title: 'Quines dades recollim',
        body: [
          "• En crear el compte: correu electrònic, contrasenya (xifrada; ningú la pot llegir), nom i cognoms, nom d'usuari, gènere, edat (opcional), oposició que prepares, objectius setmanals i oposicions fetes.",
          "• Mentre fas servir l'app, i les guardem al teu compte perquè les recuperis en qualsevol mòbil: hores d'estudi, resultats dels tests i simulacres, marques de les proves físiques, planificació, dates d'examen, gimnasos i el teu casc.",
          "• Les respostes als tests i, si en deixes, les valoracions i els comentaris de les preguntes.",
          "• Si formes part d'un Torn: de quins Torns ets membre i les marques que t'envien o envies als companys.",
          "No recollim alçada, pes ni cap altra dada de salut.",
        ],
      },
      {
        title: 'Ubicació',
        body: [
          "Només si tu ho permets, l'app fa servir la ubicació del mòbil per ordenar els gimnasos de més a prop a més lluny. Es fa servir al mòbil i no la guardem.",
          "Si afegeixes un gimnàs, en desem el nom, el poble i el punt del mapa on és el gimnàs (no on ets tu), perquè la resta d'usuaris el puguin trobar.",
        ],
      },
      {
        title: 'Què veuen els altres usuaris',
        body: [
          "• El teu nom d'usuari i les teves notes i temps de les proves físiques, als rànquings (Comunitat, Parc i Torn). Per classificar-te al barem que et toca (Dones / Resta) també es fa servir el gènere, però no es mostra.",
          "• Els membres dels teus Torns veuen el teu nom d'usuari.",
          "El teu nom i cognoms, el correu, l'edat i la resta de dades no els veu ningú més.",
        ],
      },
      {
        title: 'Per a què les fem servir',
        body: [
          "• Gestionar el teu compte i que puguis entrar des de qualsevol mòbil amb les teves dades.",
          "• El gènere serveix per aplicar el barem oficial de les proves físiques que et correspon (Dones / Resta).",
          "• Mostrar els rànquings i fer funcionar els Torns.",
          "• Enviar-te els correus del compte, com el codi per recuperar la contrasenya.",
          "• Les respostes, valoracions i comentaris serveixen per millorar el banc de preguntes: detectar preguntes errònies, massa fàcils o mal redactades.",
          "Els recordatoris de l'app (feina del dia, el que et queda, data de l'examen) es programen al mòbil: no passen per cap servidor.",
          'No venem les teves dades ni les fem servir per a publicitat.',
        ],
      },
      {
        title: 'Base legal',
        body: [
          "L'execució del servei que demanes en crear el compte i el teu consentiment. Pots retirar el consentiment quan vulguis esborrant el compte.",
        ],
      },
      {
        title: 'On es guarden i amb qui es comparteixen',
        body: [
          "• Supabase, el nostre proveïdor de base de dades i d'inici de sessió, guarda les dades del compte en servidors de la Unió Europea.",
          "• Resend envia els correus del compte des de servidors de la Unió Europea.",
          "• OpenStreetMap rep el text que escrius al cercador d'adreces i el punt del mapa quan afegeixes un gimnàs, i serveix les imatges del mapa.",
          "Aquests proveïdors només tracten les dades per encàrrec nostre. No les cedim a ningú més, tret que ho exigeixi la llei.",
        ],
      },
      {
        title: 'Quant de temps',
        body: [
          `Mentre tinguis el compte. El pots esborrar quan vulguis des de l'app (Perfil → Esborrar el compte). Si ja no tens l'app, escriu a ${CONTACTE} des del correu del compte i l'esborrarem.`,
          "Si l'esborres, eliminem les teves dades personals i desapareixes dels rànquings i dels Torns. Les respostes i valoracions es poden conservar de forma anònima, sense res que t'identifiqui, per mantenir les estadístiques de les preguntes. Els gimnasos que hagis afegit es queden, sense cap vincle amb tu.",
        ],
      },
      {
        title: "Llista d'espera de la web",
        body: [
          "Si t'apuntes a la llista d'espera d'opovers.com, guardem el correu i el tipus de mòbil (Android o iPhone) només per avisar-te quan l'app surti i, si tens Android, convidar-te a la versió de prova. Ho fem amb el teu consentiment, que pots retirar quan vulguis.",
          `Esborrem la llista quan l'app ja és a les botigues i us hem avisat. Si vols sortir-ne abans, escriu a ${CONTACTE}.`,
        ],
      },
      {
        title: 'Els teus drets',
        body: [
          `Pots demanar accedir a les teves dades, corregir-les, esborrar-les, limitar-ne o oposar-te'n al tractament i endur-te-les (portabilitat). Escriu a ${CONTACTE}. Si creus que no les tractem bé, pots reclamar a l'Agència Espanyola de Protecció de Dades (aepd.es) o a l'Autoritat Catalana de Protecció de Dades (apdcat.cat).`,
        ],
      },
      {
        title: 'Edat mínima',
        body: ["Per crear un compte has de tenir com a mínim 16 anys."],
      },
      {
        title: 'Canvis',
        body: ["Si canviem aquesta política, t'ho direm a l'app abans que s'apliqui."],
      },
    ],
  },

  termes: {
    title: "Termes d'ús",
    updated: UPDATED,
    sections: [
      {
        title: 'Acceptació',
        body: ["En crear un compte acceptes aquests termes. Si no hi estàs d'acord, no facis servir l'app."],
      },
      {
        title: 'El servei',
        body: [
          `${BRAND_NAME} és, de moment, gratuït i està en fase de proves. Les funcions poden canviar, aparèixer o desaparèixer, i hi pot haver errors o interrupcions.`,
          "Les teves hores, marques, planificació i resultats es guarden al compte i els recuperes en qualsevol mòbil en iniciar sessió.",
        ],
      },
      {
        title: 'El teu compte',
        body: [
          "Ets responsable de mantenir la contrasenya en secret. El nom d'usuari no pot ser ofensiu ni fer-se passar per una altra persona.",
        ],
      },
      {
        title: 'Rànquings i Torns',
        body: [
          "Als rànquings surten el teu nom d'usuari i les teves notes i temps de les proves físiques.",
          "Dins d'un Torn, un company pot cronometrar-te i enviar-te la marca. No entra a les teves dades fins que tu l'acceptes.",
        ],
      },
      {
        title: 'Ús correcte',
        body: [
          "Els comentaris a les preguntes han de ser respectuosos i servir per millorar-les.",
          "Les marques han de ser reals. Enviar marques falses a un company o inflar les teves per pujar al rànquing pot suposar que les esborrem.",
          `No hi tolerem noms ofensius ni usuaris abusius. Si en veus algun, escriu-nos a ${CONTACTE}: si cal, canviarem el nom o tancarem el compte.`,
        ],
      },
      {
        title: 'Entrenament físic',
        body: [
          `Les proves físiques són exigents. Abans d'entrenar-les, assegura't que estàs en condicions de fer-ho i, si tens dubtes, consulta un professional. ${BRAND_NAME} només en registra els temps: no és un pla d'entrenament ni un consell mèdic.`,
        ],
      },
      {
        title: 'Sense garanties',
        body: [
          "El material és de pràctica i no oficial. Les notes i projeccions que dona l'app són orientatives i no garanteixen cap resultat a l'oposició.",
        ],
      },
      {
        title: 'Canvis',
        body: ["Si canviem aquests termes, t'ho direm a l'app."],
      },
      {
        title: 'Llei aplicable',
        body: ["Aquests termes es regeixen per la llei espanyola. Si hi ha algun desacord, mirarem de resoldre'l primer parlant-ne a hola@opovers.com."],
      },
    ],
  },

  cookies: {
    title: 'Política de cookies',
    updated: UPDATED,
    sections: [
      {
        body: [
          `${BRAND_NAME} no fa servir cookies de publicitat, d'analítica ni de seguiment.`,
          "A la versió web, l'app guarda al navegador (emmagatzematge local) la sessió iniciada i les teves dades d'ús: hores, marques i resultats. És imprescindible perquè l'app funcioni i no es comparteix amb tercers. Pots esborrar-ho des de la configuració del navegador; en fer-ho, es tancarà la sessió i es perdran les dades que només es guarden al dispositiu.",
        ],
      },
    ],
  },
};

export const isLegalDoc = (d: unknown): d is LegalDoc =>
  d === 'avis' || d === 'privacitat' || d === 'termes' || d === 'cookies';
