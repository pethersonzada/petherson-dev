// Responsive derivatives of the four Home screenshots. Original files remain
// unchanged and are still available to the full-size galleries.
export const homeImageVariants=Object.freeze({
 "bevans-painel-atual-demo.jpg":[160,256,384,560,640],
 "bevans-rota-clara-demo.jpg":[160,256,384,560,640],
 "devproof-resume.jpg":[256,384,560,768,960,1280],
 "marketplace.webp":[256,384,560,768,960,1280]
});
// Product derivatives share the same original files and quality as the existing home set.
const mobile=[160,224,256,320,384,448,560,640];
const compact=[160,224,320,384,443];
const web=[256,320,384,480,560,640,672,768,960,1280];
const desktop=[256,320,384,480,560,640,768,960,1170];
export const productImageVariants=Object.freeze({
 ...homeImageVariants,
 "bevans-painel-atual-demo.jpg":mobile,"bevans-rota-clara-demo.jpg":mobile,
 "bevans-navegacao-clara-demo.jpg":mobile,"bevans-navegacao-escura-demo.jpg":mobile,
 "bevans-rota-escura-demo.jpg":mobile,"bevans-notificacoes.jpg":mobile,
 "bevans-perfil-atual-demo.jpg":mobile,"bevans-login-claro.jpg":mobile,"bevans-login-escuro.jpg":mobile,
 "revisao.webp":compact,"rotas.webp":compact,"turma.webp":compact,
 "devproof-home.jpg":web,"devproof-resume.jpg":web,
 "rm-control-overview.jpg":web,"rm-control-import.jpg":web,"rm-control-tickets.jpg":web,
 "marketplace.webp":web,"marketplace-categoria.webp":web,"marketplace-catalogo.webp":web,
 "marketplace-perfil.webp":web,"marketplace-dashboard.webp":web,"marketplace-timeline.webp":web,
 "painel.webp":web,"resolvido.webp":web,
 "face-recognition-desktop.jpg":desktop,"face-recognition-pessoas.jpg":desktop,"face-recognition-landing.jpg":web
});
export function responsiveCaseImage(src){
 if(typeof src!=="string")return null;
 const match=src.match(/^(.*\/cases\/)([^/]+)$/);
 if(!match||!Object.hasOwn(productImageVariants,match[2]))return null;
 return productImageVariants[match[2]].map(width=>match[1]+"optimized/"+match[2]+"-"+width+".webp "+width+"w").join(", ");
}
