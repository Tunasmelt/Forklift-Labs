"use client";

import { createContext, useCallback, useContext, useState } from "react";
import Script from "next/script";
import ContactModal from "./ContactModal";

const ContactContext = createContext(() => {});

/** Any component can call `useContact()()` to open the one shared contact modal. */
export function useContact() {
  return useContext(ContactContext);
}

export default function ContactProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openContact = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <ContactContext.Provider value={openContact}>
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      {children}
      <ContactModal open={open} onClose={close} />
    </ContactContext.Provider>
  );
}
