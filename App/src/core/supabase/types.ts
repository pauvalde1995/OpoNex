// Tipos de las filas de Supabase — espejo de `supabase/01_schema.sql`.
// Si se toca el schema, se toca esto. No se genera automáticamente a propósito:
// el schema es pequeño y estable, y así no hace falta la CLI para compilar.

// ── Enums (los CHECK del schema) ────────────────────────────────────────────
export type QuestionOrigen = 'oficial' | 'ia' | 'glossari';
export type QuestionStatus = 'pending' | 'validating' | 'approved' | 'rejected';
export type EstatContingut = 'valida' | 'anulada' | 'norma_derogada';
export type Dificultat = 'basic' | 'mitja' | 'avancat' | 'molt_dificil';
export type BlocLetter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I';
export type OptionLetter = 'A' | 'B' | 'C' | 'D';
export type TestPurposeDb = 'test' | 'simulacre' | 'oficial' | 'vocabulari' | 'formules';

// Valoración de una pregunta por el usuario. Escala de valencia, no lista de
// problemas: recoger solo quejas nunca dice qué preguntas FUNCIONAN.
export type Valoracio = 'bona' | 'neutral' | 'dolenta';
export type FeedbackStatus = 'open' | 'reviewed' | 'dismissed';

// ── Opciones (columna JSONB) ────────────────────────────────────────────────
// El ORDEN es la letra: opcions[0] = A, [1] = B, [2] = C, [3] = D. No se guarda
// la letra dentro del objeto para que no pueda contradecir a la posición.
export type QuestionOption = {
  text: string;
  correcta: boolean;
  explicacio?: string;   // por qué es correcta, o por qué es un distractor
};

export type QuestionRow = {
  id: string;
  codi: string;                 // ID humano del vault: "P09-CONV-01" | "81/19.1#89"
  origen: QuestionOrigen;
  tipus: 'test' | 'vocabulari' | 'formula';   // vocabulari: pregunta = terme (30/11/2026)
  grup: string | null;          // `###` del temari (només vocabulari/fórmules)
  tema_numero: number;          // 1..34
  bloc: BlocLetter;
  enunciat: string;
  opcions: QuestionOption[];
  explicacio: string | null;
  cita_font: string | null;
  dificultat: Dificultat | null;
  anio: number | null;
  examen_origen: string | null;
  status: QuestionStatus;
  estat_contingut: EstatContingut;
  validesa_legal: string | null;
  created_at: string;
  updated_at: string;
};

// Una sección del temario. Espejo de `supabase/05_temari.sql`.
export type TemariSeccioRow = {
  id: string;
  tema: number;            // 1..34
  ordre: number;           // orden de lectura dentro del tema
  nivell: number;          // 2 = secció · 3 = subsecció · 4 = sub-subsecció
  numero: string | null;   // '2.5' — la clave de anclaje de las citas
  titol: string;
  cos: string;             // markdown crudo del vault
  actualitzat: string;
};

// Espejo de 01_schema.sql + 06_auth_perfil.sql. Con cuenta, `id = user_id`
// (= auth.uid()); los perfiles de alias antiguos llevan `user_id` a null.
export type ProfileRow = {
  id: string;
  alias: string;                 // NICKNAME: l'únic que veuen els altres
  nom?: string | null;           // 18_nom_cognoms.sql — privats (RLS: només tu)
  cognoms?: string | null;
  created_at: string;
  user_id: string | null;
  oposicio: string | null;
  genere: 'H' | 'M' | null;
  edat: number | null;
  objectiu_estudi: number | null;
  objectiu_fit: number | null;
  oposicions_fetes: 0 | 1 | 2 | null;
  updated_at: string;
};

export type TestSessionRow = {
  id: string;
  profile_id: string | null;
  purpose: TestPurposeDb;
  scope: Record<string, unknown> | null;
  is_sucre: boolean;
  started_at: string;
  finished_at: string | null;
  seconds_spent: number | null;
  // false = la dejó a medias. `finished_at` ya no lo distingue: se inserta
  // siempre puesto, porque la sesión se guarda al final y de una vez.
  completed: boolean;
};

// El feedback vive AQUÍ, en la misma fila que la respuesta — no en una tabla
// aparte. En la app la valoración solo aparece tras contestar, así que la
// relación ya es 1:1 (ver supabase/01_schema.sql).
export type AnswerRow = {
  id: string;
  session_id: string;
  question_id: string;
  chosen: OptionLetter | null;   // null = en blanco
  is_correct: boolean;
  ms_spent: number | null;
  answered_at: string;
  valoracio: Valoracio | null;   // 👎😐👍 — opcional
  comentari: string | null;      // opcional e independiente de la valoración
  feedback_status: FeedbackStatus;
};

// Ayuda a supabase-js a tipar `.from(...)`. Solo las tablas/vistas que toca la
// app: las vistas de feedback son de Pau y no se leen desde aquí.
//
// ⚠️ NO poner `Insert: never` / `Update: never` para "prohibir" operaciones.
// supabase-js exige que cada entrada tenga Row/Insert/Update/Relationships con
// forma de objeto; en cuanto una es `never`, el genérico colapsa y TODAS las
// tablas pasan a tipar como `never[]` — con errores que no señalan la causa.
// **Quien prohíbe de verdad es la RLS** (`supabase/03_rls.sql`), no estos tipos.
// Al insertar se pueden omitir dos clases de columnas: las que genera Postgres
// (`Generated`) y las que aceptan NULL — omitirlas es exactamente lo mismo que
// mandar null, así que obligar a escribirlas sería ruido en cada llamada.
type NullableKeys<T> = { [K in keyof T]-?: null extends T[K] ? K : never }[keyof T];

type Insertable<T, Generated extends keyof T> =
  Omit<T, Generated | NullableKeys<T>> & Partial<Pick<T, Generated | NullableKeys<T>>>;

// 11_gyms.sql — gimnasos compartits. `pending` ja es veu i es pot triar
export type GymStatus = 'approved' | 'pending' | 'merged';
export type GymRow = {
  id: string;
  name: string;
  town: string | null;
  lat: number | null;
  lng: number | null;
  status: GymStatus;
  merged_into: string | null;
  created_by: string | null;
  created_at: string;
};

// 12_user_data.sql — les dades de l'usuari (claus d'AsyncStorage) al compte
export type UserDataRow = { user_id: string; key: string; value: string | null; updated_at: string };

// 13_guardies.sql — grups d'opositors que entrenen junts
export type Json = string | number | boolean | null | { [k: string]: Json | undefined } | Json[];
// gym_id: el PARC (gimnàs) del Torn, null = Lliure (19_torn_parc.sql)
export type GuardiaRow = { id: string; name: string; code: string; created_by: string | null; created_at: string; gym_id?: string | null };
export type TornSearchRow = {
  guardia_id: string; guardia_name: string; gym_id: string | null; gym_name: string | null; gym_town: string | null;
  members: number; is_member: boolean; pending: boolean;
};
export type TornRequestRow = { id: string; user_id: string; alias: string | null; created_at: string };
export type GuardiaMemberRow = {
  guardia_id: string; user_id: string; alias: string | null; role: 'admin' | 'member'; joined_at: string;
  barem?: 'dones' | 'resta' | null;   // 14_guardia_barem.sql (abans d'executar-lo, absent)
};
// 15_ranking_guardia.sql — el resum de notes que cadascú publica per al rànquing
// 17_ranking_comunitat.sql: + barem i el temps (s) de la marca que compta a cada prova
export type FitSummaryRow = {
  user_id: string; nota: number | null; vegetacio: number | null; estructural: number | null; aquatic: number | null;
  barem: 'dones' | 'resta' | null;
  vegetacio_sec: number | null; estructural_sec: number | null; aquatic_sec: number | null;
  // 23_ranking_record.sql: la millor de sempre
  rec_nota?: number | null; rec_vegetacio?: number | null; rec_estructural?: number | null; rec_aquatic?: number | null;
  rec_vegetacio_sec?: number | null; rec_estructural_sec?: number | null; rec_aquatic_sec?: number | null;
  monthly?: Json | null;   // millor temps de cada mes per prova (slider 1–6 mesos)
  updated_at: string;
};
export type RankingRow = Omit<FitSummaryRow, 'updated_at'> & { alias: string | null };
export type PendingMarkRow = {
  id: string; from_alias: string | null; guardia_name: string | null;
  exercise: string; entry: Json; created_at: string;
};

export type Database = {
  public: {
    Tables: {
      // Solo lo escribe el ETL con service_role: la RLS no da INSERT a anon.
      questions: {
        Row: QuestionRow;
        Insert: Insertable<QuestionRow, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<QuestionRow>;
        Relationships: [];
      };
      // Contenido público, como `questions`: `anon` solo LEE. Escribe el ETL
      // del temario con service_role.
      temari_seccions: {
        Row: TemariSeccioRow;
        Insert: Insertable<TemariSeccioRow, 'id' | 'actualitzat'>;
        Update: Partial<TemariSeccioRow>;
        Relationships: [];
      };
      profiles: {
        Row: ProfileRow;
        Insert: Insertable<ProfileRow, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<ProfileRow>;
        Relationships: [];
      };
      // Se inserta YA CERRADA, al acabar el test. `anon` no tiene UPDATE:
      // actualizar exigiría darle SELECT, y eso le dejaría leer las sesiones
      // de los demás (ver supabase/04_sessions_sense_update.sql).
      test_sessions: {
        Row: TestSessionRow;
        Insert: Insertable<TestSessionRow, 'id' | 'started_at' | 'completed'>;
        Update: Partial<TestSessionRow>;
        Relationships: [];
      };
      answers: {
        Row: AnswerRow;
        // Se insertan en LOTE al acabar (o abandonar) el test, con la
        // valoración ya dentro. La RLS no permite UPDATE.
        Insert: Insertable<AnswerRow, 'id' | 'answered_at' | 'feedback_status'>;
        Update: Partial<AnswerRow>;
        Relationships: [];
      };
      // Només les pròpies. S'escriu amb la funció `user_data_put` (guanya la més nova)
      user_data: {
        Row: UserDataRow;
        Insert: Insertable<UserDataRow, 'user_id'>;
        Update: Partial<UserDataRow>;
        Relationships: [];
      };
      fit_summary: {
        Row: FitSummaryRow;
        Insert: Insertable<FitSummaryRow, 'user_id' | 'updated_at'>;
        Update: Partial<FitSummaryRow>;
        Relationships: [];
      };
      // 13_guardies.sql — només les meves (RLS). S'escriu amb les funcions guardia_*
      guardies: {
        Row: GuardiaRow;
        Insert: Insertable<GuardiaRow, 'id' | 'created_at'>;
        Update: Partial<GuardiaRow>;
        Relationships: [];
      };
      // Llegeix tothom; crea només qui té compte, sempre `pending` (RLS)
      gyms: {
        Row: GymRow;
        Insert: Insertable<GymRow, 'id' | 'status' | 'created_by' | 'created_at'>;
        Update: Partial<GymRow>;
        Relationships: [];
      };
    };
    Views: {
      questions_servibles: { Row: QuestionRow; Relationships: [] };
    };
    Functions: {
      // 08_alias_unic.sql — "està lliure aquest nom?" sense poder llistar-los
      alias_disponible: { Args: { p_alias: string }; Returns: boolean };
      // 13_guardies.sql — Guàrdies i marques entre companys
      guardia_crear:   { Args: { p_name: string; p_gym?: string | null }; Returns: GuardiaRow };
      guardia_parc:    { Args: { p_guardia: string; p_gym: string | null }; Returns: undefined };
      // 20_torns_cercar.sql — buscar Parcs/Torns i sol·licituds
      torns_cercar:     { Args: { p_q: string }; Returns: TornSearchRow[] };
      torn_sollicitar:  { Args: { p_guardia: string }; Returns: undefined };
      torn_retirar:     { Args: { p_guardia: string }; Returns: undefined };
      torn_sollicituds: { Args: { p_guardia: string }; Returns: TornRequestRow[] };
      torn_resoldre:    { Args: { p_req: string; p_accept: boolean }; Returns: undefined };
      guardia_unir:    { Args: { p_code: string }; Returns: GuardiaRow };
      guardia_sortir:  { Args: { p_guardia: string }; Returns: undefined };
      guardia_membres: { Args: Record<string, never>; Returns: GuardiaMemberRow[] };
      marca_enviar:    { Args: { p_to: string; p_guardia: string; p_exercise: string; p_entry: Json }; Returns: string };
      marca_resoldre:  { Args: { p_id: string; p_accept: boolean }; Returns: undefined };
      marques_pendents: { Args: Record<string, never>; Returns: PendingMarkRow[] };
      guardia_ranking: { Args: { p_guardia: string }; Returns: RankingRow[] };
      comunitat_ranking: { Args: { p_barem: string }; Returns: RankingRow[] };
      parc_ranking:      { Args: { p_gym: string }; Returns: RankingRow[] };   // 21_ranking_parc.sql
      // 16_guardia_admin.sql — només admins
      guardia_admin:      { Args: { p_guardia: string; p_user: string; p_admin: boolean }; Returns: undefined };
      guardia_expulsar:   { Args: { p_guardia: string; p_user: string }; Returns: undefined };
      guardia_reanomenar: { Args: { p_guardia: string; p_name: string }; Returns: undefined };
      guardia_nou_codi:   { Args: { p_guardia: string }; Returns: string };
      // 12_user_data.sql — puja claus; només guanyen les més noves
      user_data_put: { Args: { rows: { key: string; value: string | null; updated_at: string }[] }; Returns: undefined };
      // 26_botigues.sql (04/12/2026)
      esborrar_compte: { Args: Record<string, never>; Returns: undefined };

    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
