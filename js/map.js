/**
 * Classe responsável por inicializar e manipular o mapa.
 * Utiliza a biblioteca Leaflet para renderizar um mapa interativo com camada de tiles do OpenStreetMap.
 */
export class MapView {
  /**
   * Cria uma nova instância do MapView.
   * @param {string} divId ID do elemento HTML onde o mapa será renderizado
   */
  constructor(divId) {
    this.divId = divId;
    this.map = null;
    this.marker = null;
  }

  /**
   * Inicializa o mapa e adiciona um marcador na posição inicial.
   * Faz o carregamento dinâmico da biblioteca Leaflet se necessário.
   * @param {{latitude: number, longitude: number}} coords Coordenadas iniciais
   */
  async init(coords) {
    const L = await this._loadLeaflet();
    // criar mapa e centralizar
    this.map = L.map(this.divId);
    this.map.setView([coords.latitude, coords.longitude], 16);
    // camada de tiles do OpenStreetMap
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(this.map);
    // marcador inicial
    this.marker = L.marker([coords.latitude, coords.longitude]).addTo(this.map)
      .bindPopup('Você está aqui')
      .openPopup();
  }

  /**
   * Atualiza a posição do marcador e centraliza o mapa na nova posição.
   * @param {{latitude: number, longitude: number}} coords Coordenadas atualizadas
   */
  update(coords) {
    if (this.map && this.marker) {
      this.map.setView([coords.latitude, coords.longitude]);
      this.marker.setLatLng([coords.latitude, coords.longitude]);
    }
  }

  /**
   * Carrega a biblioteca Leaflet de forma dinâmica.
   * Caso já esteja carregada, retorna imediatamente.
   * @returns {Promise<any>} Objeto global L do Leaflet
   */
  async _loadLeaflet() {
    // Se a biblioteca já estiver carregada (por exemplo, por outro módulo), reutilize-a
    if (window.L) {
      return window.L;
    }
    // Carregar dinamicamente a versão 1.9.4 do Leaflet. A mudança de versão e hash
    // corrige um problema onde o SRI (integridade) incorreto impedia o
    // carregamento do script, resultando em um mapa não sendo exibido. O hash a
    // seguir corresponde ao valor oficial do arquivo leaflet.js conforme
    // documentado no site do Leaflet【846220980245197†L34-L40】.
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      // SRI correto para a versão 1.9.4 do Leaflet, conforme a documentação oficial.
      script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
      script.crossOrigin = '';
      script.onload = () => resolve(window.L);
      script.onerror = () => reject(new Error('Falha ao carregar o Leaflet'));
      document.head.appendChild(script);
    });
  }
}