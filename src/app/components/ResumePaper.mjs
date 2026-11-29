import { createElement as h } from "react";
export default function ResumePaper({data}) {
 const [email,...links]=data.contact;
 return h("div",{className:"resume-paper",lang:data.lang},
  h("header",null,
   h("h1",null,data.name),h("p",{className:"lead"},data.subtitle),
   h("p",null,data.location," · ",h("a",{href:email.href},email.label)),
   h("p",null,...links.flatMap((link,i)=>[...(i?[" · "]:[]),h("a",{key:link.href,href:link.href},link.label)]))),
  ...data.sections.map(section=>h("section",{key:section.title},h("h2",null,section.title),
   ...section.items.flatMap((item,i)=>[...(item.title?[h("h3",{key:i+"h"},item.title)]:[]),h("p",{key:i+"p"},item.body)]))));
}
