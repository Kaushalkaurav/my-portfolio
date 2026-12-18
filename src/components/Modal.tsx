import {useLayoutEffect,useRef,type ReactNode} from 'react';
export default function Modal({title,children,onClose,label}:{title:string;children:ReactNode;onClose:()=>void;label:string}) {
 const ref=useRef<HTMLDialogElement>(null);const closeRef=useRef<HTMLButtonElement>(null);
 useLayoutEffect(()=>{const d=ref.current; const prev=document.activeElement as HTMLElement|null; if(d&&!d.open)d.showModal();closeRef.current?.focus();return()=>{if(d?.open)d.close();prev?.focus({preventScroll:true})}},[]);
 return <dialog ref={ref} className="modal" aria-labelledby="modal-title" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}}>
   <div className="modal-header"><span>{label}</span><button ref={closeRef} className="icon-btn" aria-label="Close dialog" onClick={onClose}>×</button></div>
   <div className="modal-body"><h2 id="modal-title">{title}</h2>{children}</div>
 </dialog>
}
