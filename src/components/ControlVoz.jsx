import SpeechRecognition from 'react-speech-recognition';
import { styles } from '../styles/theme';

function ControlVoz({ listening }) {
  
  // Botón de activar el micrófono
  const obtenerConfiguracionActivar = () => {
    if (listening) {
      return {
        texto: 'Escuchando...',
        estilo: styles.btnActive
      };
    } else {
      return {
        texto: 'Activar microfono',
        estilo: styles.btnStart
      };
    }
  };
  
  // Botón para parar el micrófono
  const obtenerConfiguracionParar = () => {
    if (listening) {
      return {
        deshabilitado: false,
        opacidad: 1,
        cursor: 'pointer'
      };
    } else {
      return {
        deshabilitado: true,
        opacidad: 0.5,
        cursor: 'not-allowed'
      };
    }
  };

  const configActivar = obtenerConfiguracionActivar();
  const configParar = obtenerConfiguracionParar();

  return (
    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '20px', flexWrap: 'wrap' }}>
      <button 
        onClick={() => SpeechRecognition.startListening({ continuous: true, language: 'es-ES' })} 
        style={configActivar.estilo}
      >
        {configActivar.texto}
      </button>
      
      <button 
        onClick={SpeechRecognition.stopListening} 
        style={{
          ...styles.btnStop,
          opacity: configParar.opacidad,
          cursor: configParar.cursor
        }}
        disabled={configParar.deshabilitado}
      >
        Parar
      </button>
    </div>
  );
}

export default ControlVoz;