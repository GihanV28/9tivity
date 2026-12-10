"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

type Props = {
  name: string;
  role: string;
  bio?: string;
  /** Photo path when the file exists in /public, otherwise null for the initials placeholder. */
  photo: string | null;
  initials: string;
  tone: "green" | "white" | "ink";
  /** Image sizes hint for next/image. */
  sizes: string;
};

/**
 * One team tile: a 4:5 portrait with the name and role below it.
 * When there is a bio, the portrait is a button: hover (devices that can hover), keyboard focus or a
 * click/tap slides the bio up over the photo; Escape, a tap elsewhere or moving focus away closes it.
 * Without a bio the tile is static (photo, name and role only).
 */
export default function TeamCard({ name, role, bio, photo, initials, tone, sizes }: Props) {
  const [open, setOpen] = useState(false);
  const panel = useId();
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !btn.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const portrait = photo ? (
    <>
      <Image src={photo} alt={`Portrait of ${name}`} fill sizes={sizes} />
      {/* Pre-blurred copy: only its opacity changes when the bio opens, so the blur is never animated. */}
      {bio && <Image src={photo} alt="" aria-hidden="true" className="tm-blur" fill sizes={sizes} />}
    </>
  ) : (
    <span className="tm-initials" data-tone={tone} aria-hidden="true">{initials}</span>
  );

  return (
    <div className="tm">
      {bio ? (
        <button
          ref={btn}
          type="button"
          className="tm-frame has-bio"
          data-tone={tone}
          aria-expanded={open}
          aria-controls={panel}
          aria-label={`${name}: ${open ? "hide" : "show"} bio`}
          onClick={() => setOpen((o) => !o)}
          onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOpen(true)}
          onBlur={() => setOpen(false)}
        >
          {portrait}
          <span className="tm-panel" id={panel}>
            <span className="tm-bio">{bio}</span>
          </span>
        </button>
      ) : (
        <div className="tm-frame" data-tone={tone}>{portrait}</div>
      )}
      <h3 className="tm-name">{name}</h3>
      <p className="tm-role">{role}</p>
    </div>
  );
}
