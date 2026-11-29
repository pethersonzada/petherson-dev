"use client";
import Image from "next/image";
import { useRef, useState } from "react";

export default function ProjectGallery({ images, mobile = false, en=false }) {
  const dialog = useRef(null);
  const opener = useRef(null);
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const [file, caption] = images[index];
  function open(i, event) {
    opener.current = event.currentTarget;
    setIndex(i);
    setOpened(true);
    dialog.current.showModal();
  }
  function restoreFocus() { setOpened(false); opener.current?.focus(); }
  function move(delta) { setIndex(i => (i + delta + images.length) % images.length); }
  return <>
    <div className={mobile ? "gallery mobile" : "gallery"}>
      {images.map(([name, text], i) => <figure key={name}>
        <button className="gallery-trigger" type="button" aria-label={(en?"Enlarge image: ":"Ampliar imagem: ") + text} onClick={e => open(i, e)}>
          <Image src={"/cases/" + name + ".webp"} width={mobile ? 355 : 1280} height={mobile ? 770 : 850} sizes={mobile ? "(max-width: 520px) 215px, 250px" : "(max-width: 520px) 90vw, 540px"} alt="" />
          <span className="gallery-zoom" aria-hidden="true">{en?"Enlarge ↗":"Ampliar ↗"}</span>
        </button>
        <figcaption>{text}</figcaption>
      </figure>)}
    </div>
    <dialog ref={dialog} className="gallery-dialog" aria-labelledby="gallery-title" onClose={restoreFocus} onKeyDown={e => {
      if(e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); move(e.key === "ArrowLeft" ? -1 : 1); }
    }}>
      <div className="gallery-dialog-header"><h2 id="gallery-title">{en?"Project screenshots":"Telas do projeto"}</h2><button type="button" onClick={() => dialog.current.close()}>{en?"Close ×":"Fechar ×"}</button></div>
      <div className="gallery-full-image">{opened && <Image src={"/cases/" + file + ".webp"} width={mobile ? 355 : 1280} height={mobile ? 770 : 850} sizes="90vw" alt={caption}/>}</div>
      <p role="status" className="gallery-caption">{index + 1} {en?"of":"de"} {images.length} · {caption}</p>
      <div className="gallery-dialog-actions"><button type="button" onClick={() => move(-1)}>{en?"← Previous":"← Anterior"}</button><a className="textlink" href={"/cases/" + file + ".webp"} target="_blank" rel="noreferrer">{en?"Open original image ↗":"Abrir imagem original ↗"}</a><button type="button" onClick={() => move(1)}>{en?"Next →":"Próxima →"}</button></div>
    </dialog>
  </>;
}
