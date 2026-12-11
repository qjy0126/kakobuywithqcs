"use client";

import { useState } from "react";
import styles from "./AnnouncementBar.module.css";

export function AnnouncementBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={styles.bar}>
        <button type="button" className={styles.button} onClick={() => setOpen(true)}>
          ⚠️ Google rankings fluctuate daily! Bookmark this page or save it to your home
          screen so you never lose it. 🔥
        </button>
      </div>
      {open ? (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="bookmark-title">
          <div className={styles.modal}>
            <h3 id="bookmark-title">Found something useful?</h3>
            <p>Bookmark this page so you can find your way back!</p>
            <p className={styles.muted}>
              On Windows or Linux, press Ctrl + D. On Mac, press ⌘ + D. On mobile, use your
              browser menu and choose Add Bookmark.
            </p>
            <button type="button" className={styles.close} onClick={() => setOpen(false)}>
              Got it
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
