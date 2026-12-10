/**
 * Token de inyección de la sonda de salud del almacenamiento.
 *
 * Mantiene separado el mecanismo de comprobación de las dependencias que
 * necesitan conocer si el servicio de persistencia está disponible.
 */
export const STORAGE_HEALTH_PORT = Symbol('STORAGE_HEALTH_PORT');

/**
 * Puerto de salida para comprobar la disponibilidad del almacenamiento.
 *
 * El resultado es deliberadamente desconocido para la aplicación: cada
 * adaptador puede devolver la respuesta técnica de su cliente, mientras el
 * componente de runtime interpreta esa respuesta sin acoplarse al proveedor.
 */
export interface StorageHealthPort {
  /**
   * Ejecuta una comprobación ligera y de solo lectura.
   *
   * La implementación debe resolver cuando el almacenamiento responde y
   * rechazar con el error original cuando detecta un fallo de acceso,
   * conectividad o configuración. No debe exponer credenciales en el resultado.
   */
  check(): Promise<unknown>;
}