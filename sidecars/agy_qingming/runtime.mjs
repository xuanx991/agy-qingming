export function pageInstallAgyQingmingRuntime(owner, hash) {
  const previous = globalThis.__agyQingmingSidecar;
  if (previous?.owner > owner) return 'superseded';
  if (previous?.owner === owner && previous?.hash === hash) return true;
  const runtime = globalThis.__agyQingmingRuntime || null;
  previous?.dispose?.();

  let disposed = false;
  const api = {
    owner,
    hash,
    sync() {
      if (!disposed && globalThis.__agyQingmingRuntime === runtime) {
        runtime?.sync?.();
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (runtime && globalThis.__agyQingmingRuntime === runtime) {
        try {
          runtime.destroy?.();
        } catch {}
        delete globalThis.__agyQingmingRuntime;
      }
      if (globalThis.__agyQingmingSidecar === api) delete globalThis.__agyQingmingSidecar;
    },
  };
  globalThis.__agyQingmingSidecar = api;
  api.sync();
  return true;
}
