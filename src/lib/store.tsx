"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { buildInvoices, iso, statusOf, type Invoice, type Status } from "./data";

export type InvoiceRow = Invoice & { status: Status };

type Store = {
  ready: boolean;
  todayIso: string;
  invoices: InvoiceRow[];
  markPaid: (id: string) => void;
  sendDraft: (id: string) => void;
  toast: string | null;
  showToast: (msg: string) => void;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [raw, setRaw] = useState<Invoice[]>([]);
  const [todayIso, setTodayIso] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    // Demo data is built from today's date on the client, so it never looks stale.
    const today = new Date();
    /* eslint-disable react-hooks/set-state-in-effect */
    setTodayIso(iso(today));
    setRaw(buildInvoices(today));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const markPaid = useCallback(
    (id: string) => {
      setRaw((list) =>
        list.map((i) => (i.id === id ? { ...i, paidOn: todayIso } : i)),
      );
      showToast(`${id} marked as paid`);
    },
    [todayIso, showToast],
  );

  const sendDraft = useCallback(
    (id: string) => {
      setRaw((list) =>
        list.map((i) => (i.id === id ? { ...i, draft: false } : i)),
      );
      showToast(`${id} sent`);
    },
    [showToast],
  );

  const value = useMemo<Store>(
    () => ({
      ready: raw.length > 0,
      todayIso,
      invoices: raw.map((i) => ({ ...i, status: statusOf(i, todayIso) })),
      markPaid,
      sendDraft,
      toast,
      showToast,
    }),
    [raw, todayIso, markPaid, sendDraft, toast, showToast],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
