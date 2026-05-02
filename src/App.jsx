import { useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import ControlVoz from './components/ControlVoz';
import { styles, colors } from './styles/theme';

function App() {
  const [pagina, setPagina] = useState(0);
  const total = 5;

  // Navegacion
  const siguiente = () => {
    if (pagina < total - 1) {
      setPagina(pagina + 1);
    }
  };

  const anterior = () => {
    if (pagina > 0) {
      setPagina(pagina - 1);
    }
  };

  const primera = () => {
    if (pagina !== 0) {
      setPagina(0);
    }
  };

  const ultima = () => {
    if (pagina !== total - 1) {
      setPagina(total - 1);
    }
  };

  // Funciones para los botones manuales
  const segunda = () => {
    setPagina(1);
  };

  const tercera = () => {
    setPagina(2);
  };

  const cuarta = () => {
    setPagina(3);
  };

  const comandos = [
    { 
      command: 'siguiente', 
      callback: ({ resetTranscript }) => {
        siguiente();
        resetTranscript();
      } 
    },
    { 
      command: 'anterior', 
      callback: ({ resetTranscript }) => {
        anterior();
        resetTranscript();
      } 
    },
    { 
      command: 'primera', 
      callback: ({ resetTranscript }) => {
        primera();
        resetTranscript();
      } 
    },
    { 
      command: 'ultima', 
      callback: ({ resetTranscript }) => {
        ultima();
        resetTranscript();
      } 
    },
    { 
      command: 'última', 
      callback: ({ resetTranscript }) => {
        ultima();
        resetTranscript();
      } 
    },
    { 
      command: 'segunda', 
      callback: ({ resetTranscript }) => {
        setPagina(1);
        resetTranscript();
      } 
    },
    { 
      command: 'tercera', 
      callback: ({ resetTranscript }) => {
        setPagina(2);
        resetTranscript();
      } 
    },
    { 
      command: 'cuarta', 
      callback: ({ resetTranscript }) => {
        setPagina(3);
        resetTranscript();
      } 
    }
  ];

  const { listening, resetTranscript, transcript } = useSpeechRecognition({ commands: comandos });

  // Estado del microfono
  let mensajeMicrofono;
  let colorIndicador;

  if (listening) {
    mensajeMicrofono = 'Microfono activo';
    colorIndicador = colors.active;
  } else {
    mensajeMicrofono = 'Microfono inactivo';
    colorIndicador = '#ddd';
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        
        <h1 style={styles.title}>Presentacion por Voz</h1>
        
        <ControlVoz listening={listening} />
        
        {/* Indicador */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: colorIndicador }}></span>
          <span style={{ fontSize: '0.75rem', color: colors.textLight }}>{mensajeMicrofono}</span>
        </div>
        
        {/* Transcripcion */}
        {transcript && (
          <div style={{ backgroundColor: colors.borderLight, padding: '12px', borderRadius: '20px', marginBottom: '28px' }}>
            <span style={{ color: colors.textLight }}>Has dicho: </span>
            <strong style={{ color: colors.text }}>"{transcript}"</strong>
          </div>
        )}
        
        {/* Numero */}
        <div style={styles.slideNumber}>
          {pagina + 1}
        </div>
        
        {/* Contador */}
        <div style={{ fontSize: '0.85rem', color: colors.textLight, marginBottom: '16px' }}>
          Pagina {pagina + 1} de {total}
        </div>
        
        {/* Barra de progreso */}
        <div style={{ backgroundColor: colors.primaryLight, borderRadius: '10px', height: '4px', marginBottom: '28px' }}>
          <div style={{ backgroundColor: colors.primary, width: `${((pagina + 1) / total) * 100}%`, height: '100%', borderRadius: '10px' }} />
        </div>
        
        {/* Botones manuales */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '28px', flexWrap: 'wrap' }}>
          <button onClick={primera} style={styles.navBtn}>Primera</button>
          <button onClick={segunda} style={styles.navBtn}>Segunda</button>
          <button onClick={tercera} style={styles.navBtn}>Tercera</button>
          <button onClick={cuarta} style={styles.navBtn}>Cuarta</button>
          <button onClick={ultima} style={styles.navBtn}>Ultima</button>
          <button onClick={anterior} style={styles.navBtn}>Anterior</button>
          <button onClick={siguiente} style={styles.navBtn}>Siguiente</button>
        </div>
        
      </div>
    </div>
  );
}

export default App;