"use client";

import { useEffect, useRef, useState } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore, type Persistor } from "redux-persist";

import { makeStore, type AppStore } from "@/store/store";

interface StoreProviderProps {
  children: React.ReactNode;
}

const StoreProvider = ({ children }: StoreProviderProps) => {
  const [store] = useState<AppStore>(() => makeStore());

  const [persistor, setPersistor] = useState<Persistor | null>(null);

  const isPersistedRef = useRef<boolean>(false);

  useEffect(() => {
    if (isPersistedRef.current) return;

    isPersistedRef.current = true;

    const newPersistor = persistStore(store);
    setPersistor(newPersistor);
  }, [store]);

  return (
    <Provider store={store}>
      {persistor ? (
        <PersistGate loading={null} persistor={persistor}>
          {children}
        </PersistGate>
      ) : (
        <>{children}</>
      )}
    </Provider>
  );
};

export default StoreProvider;
