import styles from "./home.module.css";

/** Kawung batik band (the same tile as the "Cara kerja" card), a strip across a section's edge. */
export function KawungBand({ className = "" }: { className?: string }) {
  return <div className={`${styles.kawung} ${className}`} aria-hidden="true" />;
}

/** Tumpal: the row of upward triangles that borders a kain or songket. */
export function TumpalRow({ className = "" }: { className?: string }) {
  return <div className={`${styles.tumpal} ${className}`} aria-hidden="true" />;
}
