// Guarda las pruebas en el propio teléfono. Lo usan la página y el service worker.
const abrir = () => new Promise((ok, mal) => {
  const r = indexedDB.open('pruebas-avisos', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('pruebas', { keyPath: 'id' });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => mal(r.error);
});
const operar = async (modo, accion) => {
  const db = await abrir();
  try {
    return await new Promise((ok, mal) => {
      const tx = db.transaction('pruebas', modo);
      const r = accion(tx.objectStore('pruebas'));
      tx.oncomplete = () => ok(r.result);
      tx.onerror = () => mal(tx.error);
    });
  } finally { db.close(); }
};
const guardar = p => operar('readwrite', s => s.put(p));
const leer = id => operar('readonly', s => s.get(id));
const todas = () => operar('readonly', s => s.getAll());
const borrarTodo = () => operar('readwrite', s => s.clear());
