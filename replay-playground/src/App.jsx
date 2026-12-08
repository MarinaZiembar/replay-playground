import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Header from './components/Header/Header';
import Stage from './components/Stage/Stage';
import CodeEditor from './components/CodeEditor/CodeEditor';
import Preview from './components/Preview/Preview';
import Footer from './components/Footer/Footer';
import GuidesDialog from './components/GuidesDialog/GuidesDialog';
import HelpDialog from './components/HelpDialog/HelpDialog';
import { useLanguage } from './i18n/LanguageContext';
import { useDebouncedValue } from './hooks/useDebouncedValue';
import { useMotionPreference } from './hooks/useMotionPreference';
import { buildDocument, downloadFile, getExample } from './lib/document';
import { readStorage, writeStorage } from './lib/storage';
import styles from './App.module.css';

const STORAGE_KEY = 'replay:code';
const IDLE_MS = 25000;
const CALM_MS = 2500;
const UNDO_MS = 10000;

function initialCode(lang) {
  const saved = readStorage(STORAGE_KEY, null);
  if (saved && typeof saved.html === 'string' && typeof saved.css === 'string') return saved;
  return getExample(lang);
}

export default function App() {
  const { t, lang } = useLanguage();
  const [motionPaused, setMotionPaused] = useMotionPreference();
  const [code, setCode] = useState(() => initialCode(lang));
  const [dialog, setDialog] = useState(null); // 'guides' | 'help' | null
  const [updating, setUpdating] = useState(false);

  // ---------- Aster ----------
  const [mascot, setMascot] = useState(() => ({
    mood: 'happy',
    legs: 'dangle',
    look: { x: 0, y: 0 },
    messageKey: code.html.trim() || code.css.trim() ? 'hello' : 'empty',
    canUndo: false,
  }));
  const idleTimer = useRef(null);
  const calmTimer = useRef(null);
  const undoTimer = useRef(null);
  const undoSnapshot = useRef(null);

  const setMood = useCallback((next) => {
    setMascot((prev) => ({ ...prev, look: { x: 0, y: 0 }, canUndo: false, ...next }));
  }, []);

  const scheduleIdle = useCallback(() => {
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      setMood({ mood: 'sleepy', legs: 'sit', messageKey: 'sleepy' });
    }, IDLE_MS);
  }, [setMood]);

  useEffect(() => {
    scheduleIdle();
    return () => {
      clearTimeout(idleTimer.current);
      clearTimeout(calmTimer.current);
      clearTimeout(undoTimer.current);
    };
  }, [scheduleIdle]);

  const updateCode = (field) => (value) => {
    const next = { ...code, [field]: value };
    setCode(next);
    scheduleIdle();

    if (!next.html.trim() && !next.css.trim()) {
      setMood({ mood: 'meh', legs: 'stand', messageKey: 'empty' });
      return;
    }

    // Mientras escribe, Aster camina y mira hacia la vista previa.
    setMascot((prev) => ({
      ...prev,
      mood: 'curious',
      legs: 'walk',
      look: { x: 0.7, y: 0.6 },
      canUndo: false,
      messageKey: prev.messageKey === 'typing' ? prev.messageKey : 'typing',
    }));
    clearTimeout(calmTimer.current);
    calmTimer.current = setTimeout(() => {
      setMascot((prev) => ({ ...prev, mood: 'happy', legs: 'stand', look: { x: 0, y: 0 } }));
    }, CALM_MS);
  };

  // ---------- Acciones ----------
  const loadExample = () => {
    setCode(getExample(lang));
    setMood({ mood: 'wink', legs: 'dangle', messageKey: 'example' });
    scheduleIdle();
  };

  const clearCode = () => {
    if (!code.html && !code.css) {
      setMood({ mood: 'meh', legs: 'stand', messageKey: 'empty' });
      return;
    }
    undoSnapshot.current = code;
    setCode({ html: '', css: '' });
    setMood({ mood: 'surprised', legs: 'stand', look: { x: 0, y: -0.4 }, messageKey: 'cleared', canUndo: true });
    clearTimeout(undoTimer.current);
    undoTimer.current = setTimeout(() => setMascot((prev) => ({ ...prev, canUndo: false })), UNDO_MS);
    document.getElementById('html-editor')?.focus();
  };

  const undoClear = () => {
    if (undoSnapshot.current) setCode(undoSnapshot.current);
    undoSnapshot.current = null;
    setMood({ mood: 'happy', legs: 'dangle', messageKey: 'hello' });
    document.getElementById('html-editor')?.focus();
  };

  const download = () => {
    downloadFile('replay.html', buildDocument({ ...code, lang, title: 'Replay' }));
    setMood({ mood: 'happy', legs: 'dangle', messageKey: 'downloaded' });
  };

  const pokeIndex = useRef(0);
  const poke = () => {
    const pokes = t.mascot.poke;
    setMood({ mood: 'happy', legs: 'dangle', messageKey: `poke:${pokeIndex.current % pokes.length}` });
    pokeIndex.current += 1;
    scheduleIdle();
  };

  // ---------- Vista previa ----------
  const debounced = useDebouncedValue(code, 250);
  const srcDoc = useMemo(() => buildDocument({ ...debounced, lang }), [debounced, lang]);

  useEffect(() => {
    writeStorage(STORAGE_KEY, debounced);
    setUpdating(true);
    const id = setTimeout(() => setUpdating(false), 650);
    return () => clearTimeout(id);
  }, [debounced]);

  const message = mascot.messageKey.startsWith('poke:')
    ? t.mascot.poke[Number(mascot.messageKey.split(':')[1])]
    : t.mascot[mascot.messageKey];

  return (
    <>
      <a href="#html-editor" className="skip-link">
        {t.a11y.skipToEditor}
      </a>

      <Header
        onOpenGuides={() => setDialog('guides')}
        onOpenHelp={() => setDialog('help')}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((p) => !p)}
      />

      <main className={styles.main}>
        <Stage
          mascot={{ ...mascot, message }}
          onPoke={poke}
          onExample={loadExample}
          onClear={clearCode}
          onDownload={download}
          onUndo={undoClear}
        />

        <div className={styles.workspace}>
          <CodeEditor
            id="html-editor"
            language="html"
            label={t.editor.html}
            tone="orange"
            value={code.html}
            onChange={updateCode('html')}
            placeholder={t.editor.htmlPlaceholder}
            style={{ '--delay': '120ms', gridArea: 'html' }}
          />
          <CodeEditor
            id="css-editor"
            language="css"
            label={t.editor.css}
            tone="blue"
            value={code.css}
            onChange={updateCode('css')}
            placeholder={t.editor.cssPlaceholder}
            style={{ '--delay': '200ms', gridArea: 'css' }}
          />
          <Preview srcDoc={srcDoc} updating={updating} style={{ '--delay': '280ms', gridArea: 'preview' }} />
        </div>
      </main>

      <Footer />

      <GuidesDialog open={dialog === 'guides'} onClose={() => setDialog(null)} />
      <HelpDialog open={dialog === 'help'} onClose={() => setDialog(null)} />
    </>
  );
}
