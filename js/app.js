import { LocationService } from './location.js';
import { MapView } from './map.js';

// Seletores para status e botão de ação
const statusElem = document.getElementById('status');
const button = document.getElementById('locBtn');
let mapView;

/**
 * Atualiza o texto de status na interface.
 * @param {string} message
 */
function updateStatus(message) {
  statusElem.textContent = message;
}

// Assina o evento de clique no botão de obter localização
button.addEventListener('click', async () => {
  updateStatus('Solicitando localização...');
  try {
    // Tenta obter a posição atual
    const coords = await LocationService.getCurrentPosition();
    updateStatus('Localização obtida!');
    // Se o mapa ainda não existe, cria; caso contrário, apenas atualiza
    if (!mapView) {
      mapView = new MapView('map');
      await mapView.init(coords);
    } else {
      mapView.update(coords);
    }
  } catch (err) {
    updateStatus('Erro ao obter localização: ' + err.message);
  }
});