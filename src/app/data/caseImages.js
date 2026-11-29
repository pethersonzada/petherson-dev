const assets={"bevans-login":[640,1344],"bevans-notificacoes":[640,1344],"bevans-motorista":[640,1192],"marketplace-home":[1280,850],"marketplace-categories":[1280,850],"marketplace-request":[1280,850]};
export function caseImage(name,mobile=false){const size=assets[name];return {src:"/cases/"+name+(size?".jpg":".webp"),width:size?.[0]??(mobile?355:1280),height:size?.[1]??(mobile?770:850)};}
