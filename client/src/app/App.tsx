import { useMemo } from 'react';

import { HttpOrdersApi } from '../features/orders/adapters/http-orders-api';
import { OrdersPage } from '../features/orders/pages/OrdersPage';

// Este composition root es el único punto del cliente que conoce el adaptador
// HTTP concreto. La feature recibe el puerto de órdenes y permanece aislada de
// la infraestructura, de las credenciales y de cualquier detalle de AWS.
export function App() {
  // El puerto conserva la misma identidad entre renders para que los hooks no
  // reinicien innecesariamente sus cargas ni pierdan el estado de la interfaz.
  const ordersApi = useMemo(() => new HttpOrdersApi(), []);
  const pageProps = {
    api: ordersApi,
    ordersApi,
  };

  return (
    <div className="app-shell">
      <OrdersPage {...pageProps} />
    </div>
  );
}

export default App;