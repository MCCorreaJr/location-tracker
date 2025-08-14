/**
 * Serviço para obter a localização do usuário.
 * Encapsula o acesso à API de geolocalização e expõe uma interface baseada em Promises.
 */
export class LocationService {
  /**
   * Obtém a posição atual do dispositivo.
   * @returns {Promise<{latitude: number, longitude: number}>}
   */
  static getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!('geolocation' in navigator)) {
        reject(new Error('Geolocalização não suportada neste navegador.'));
        return;
      }
      // Solicitar posição atual. Definimos opções para melhorar a precisão e
      // evitar valores em cache. O uso de enableHighAccuracy indica que a
      // aplicação deseja obter a melhor precisão possível, conforme
      // recomendado na documentação da API de geolocalização【722229134115982†L160-L165】.
      const options = {
        enableHighAccuracy: true,
        timeout: 10000, // aguardar até 10 s por uma resposta precisa
        maximumAge: 0,  // não usar posições em cache
      };
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
        },
        (err) => {
          reject(err);
        },
        options
      );
    });
  }
}