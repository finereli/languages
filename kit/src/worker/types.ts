export interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  // Shared sign-in service; defaults to https://login.finereli.com. A test
  // stand-in is the only reason to change it.
  LOGIN_ORIGIN?: string;
  OPENAI_API_KEY?: string;
  SESSION_SECRET: string;
  // Short stable id for the course ("hayde", "ajde", "bora"): prefixes the
  // session and OAuth cookies and names the TTS client. Never change it on
  // a deployed course - it would sign everyone out.
  APP_ID: string;
  // BCP 47 locale for Azure SSML, e.g. "mk-MK", "pt-PT".
  TTS_LOCALE?: string;
  // Instruction for the OpenAI provider, e.g. "Speak in clear, natural
  // European Portuguese...". Azure voices are locale-specific and need none.
  TTS_INSTRUCTIONS?: string;
  // "azure" (default) or "openai" - which TTS backend synthesize() calls.
  TTS_PROVIDER?: string;
  TTS_MODEL?: string;
  TTS_VOICE?: string;
  // Azure only: milliseconds of silence before the speech, e.g. "300". A
  // phone can lose the start of a clip, and a short word has none to spare.
  // Unset means no added silence, as before.
  TTS_LEADING_SILENCE_MS?: string;
  AZURE_SPEECH_KEY?: string;
  AZURE_SPEECH_REGION?: string;
  // Set to "1" (e.g. in .dev.vars) to enable password-less local login at /api/auth/dev
  DEV_LOGIN?: string;
}

export interface SessionPayload {
  uid: number;
  email: string;
  name: string;
  picture: string;
  exp: number;
}

export type AppContext = {
  Bindings: Env;
  Variables: {
    session: SessionPayload;
  };
};
