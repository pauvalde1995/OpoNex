// Textos legals de l'app (23/11/2026).
//
// ⚠️ ESBORRANY: redactat a partir del que l'app recull DE VERITAT avui (onboarding,
// Supabase Auth, respostes i valoracions de preguntes). Abans de publicar l'app:
//   1. Omplir les dades entre [claudàtors] (responsable, NIF, adreça, correu).
//   2. Que ho revisi algú que en sàpiga (RGPD / LOPDGDD / LSSI).
//   3. Si l'app comença a recollir alguna dada nova, afegir-la aquí.

import { BRAND_NAME } from '@/core/config';

export type LegalDoc = 'avis' | 'privacitat' | 'termes' | 'cookies';

export type LegalSection = { title?: string; body: string[] };
export type LegalText = { title: string; updated: string; sections: LegalSection[] };

const UPDATED = '4 de desembre de 2026';

const RESPONSABLE = '[Nom i cognoms del titular]';
const NIF = '[NIF]';
const ADRECA = '[Adreça postal]';
const CONTACTE = '[correu de contacte]';

export const LEGAL_TEXTS: Record<LegalDoc, LegalText> = {
  avis: {
    title: 'Avís legal',
    updated: UPDATED,
    sections: [
      {
        title: 'Titular',
        body: [
          `${BRAND_NAME} és una aplicació per preparar oposicions. En compliment de la Llei 34/2002 de serveis de la societat de la informació (LSSI), el titular és ${RESPONSABLE}, amb NIF ${NIF} i domicili a ${ADRECA}. Contacte: ${CONTACTE}.`,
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
          `${BRAND_NAME} no té cap relació amb la Generalitat de Catalunya, amb el cos de Bombers ni amb cap tribunal d'oposicions. Les preguntes, el temari i les notes que dona l'app són material de pràctica: no garanteixen cap resultat a l'examen. La informació oficial és la que publica el DOGC.`,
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
          `${RESPONSABLE} (NIF ${NIF}, ${ADRECA}). Per a qualsevol qüestió sobre les teves dades: ${CONTACTE}.`,
        ],
      },
      {
        title: 'Quines dades recollim',
        body: [
          "• En crear el compte: correu electrònic, contrasenya (xifrada; ningú la pot llegir), nom d'usuari, gènere, edat (opcional), oposició que prepares, objectius setmanals i oposicions fetes.",
          "• Mentre fas servir l'app: les respostes als tests, les valoracions (👎😐👍) i els comentaris que deixes a les preguntes.",
          "• Al teu mòbil, i només al teu mòbil: les hores d'estudi, les marques de les proves físiques, la planificació setmanal i els resultats dels tests.",
          "No recollim alçada, pes ni cap altra dada de salut, ni la teva ubicació.",
        ],
      },
      {
        title: 'Per a què les fem servir',
        body: [
          "• Gestionar el teu compte i que puguis entrar des de qualsevol mòbil.",
          "• El gènere serveix per aplicar el barem oficial de les proves físiques que et correspon (Dones / Resta).",
          "• Les respostes, valoracions i comentaris serveixen per millorar el banc de preguntes: detectar preguntes errònies, massa fàcils o mal redactades.",
          'No venem les teves dades ni les fem servir per a publicitat.',
        ],
      },
      {
        title: 'Base legal',
        body: [
          "El teu consentiment, que dones en crear el compte, i l'execució del servei que demanes. Pots retirar el consentiment quan vulguis esborrant el compte.",
        ],
      },
      {
        title: 'On es guarden i amb qui es comparteixen',
        body: [
          "Les dades del compte es guarden a Supabase, el nostre proveïdor de base de dades, en servidors de la Unió Europea. Supabase només les tracta per encàrrec nostre. No les cedim a ningú més, tret que ho exigeixi la llei.",
        ],
      },
      {
        title: 'Quant de temps',
        body: [
          "Mentre tinguis el compte. El pots esborrar quan vulguis des de l'app (Perfil → Esborrar el compte), sense haver-nos d'escriure. Si l'esborres, eliminem les dades personals; les respostes i valoracions es poden conservar de forma anònima, sense res que t'identifiqui, per mantenir les estadístiques de les preguntes.",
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
        title: 'Ús correcte',
        body: [
          "Els comentaris a les preguntes han de ser respectuosos i servir per millorar-les.",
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
