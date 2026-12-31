// Copias de seguridad locales del progreso de aprendizaje.
const BACKUP_KEYS=["ok","srsState","srsNewDaily","srsSession","srsDailyCap","srsDirection","srsLimit","phQuizStats","vol","vel"];
function exportarProgreso(){
  const data={app:"chino-hsk1",schemaVersion:2,exportedAt:new Date().toISOString(),data:{}};
  try{for(const key of BACKUP_KEYS){const value=localStorage.getItem(key);if(value!==null)data.data[key]=value;}}
  catch(err){alert("El navegador no permite acceder al almacenamiento. No se ha podido crear la copia.");return;}
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json;charset=utf-8"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`chino-hsk1-progreso-${localDateKey()}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function restaurarProgreso(file){
  if(!file)return; if(file.size>2*1024*1024){alert("El archivo supera el tamaño permitido para una copia de progreso.");return;}
  const reader=new FileReader();reader.onerror=()=>alert("No se pudo leer el archivo seleccionado.");reader.onload=()=>{
    let backup;try{backup=JSON.parse(String(reader.result));}catch{alert("El archivo no contiene JSON válido.");return;}
    if(!backup||backup.app!=="chino-hsk1"||![1,2].includes(backup.schemaVersion)||!backup.data||typeof backup.data!=="object"){alert("La copia no corresponde a esta aplicación o tiene una versión incompatible.");return;}
    const allowed=new Set(BACKUP_KEYS);for(const [key,value] of Object.entries(backup.data)){if(!allowed.has(key)||typeof value!=="string"){alert("La copia contiene campos no válidos. No se ha modificado el progreso.");return;}}
    try{
      const next={...backup.data};
      if(next.ok!==undefined){const parsed=JSON.parse(next.ok);if(!Array.isArray(parsed)||parsed.some(x=>typeof x!=="string"))throw new Error("ok");}
      if(next.srsState!==undefined){const parsed=JSON.parse(next.srsState);if(!parsed||typeof parsed!=="object"||Array.isArray(parsed)||Object.keys(parsed).length>20000)throw new Error("srsState");for(const [word,state] of Object.entries(parsed)){if(typeof word!=="string"||!state||typeof state!=="object"||!Number.isFinite(Number(state.due)))throw new Error("srsState record");}}
      if(next.phQuizStats!==undefined){const parsed=JSON.parse(next.phQuizStats);if(!parsed||typeof parsed!=="object")throw new Error("phQuizStats");}
      if(next.srsNewDaily!==undefined){const parsed=JSON.parse(next.srsNewDaily);if(!parsed||typeof parsed!=="object"||Array.isArray(parsed)||!Number.isFinite(Number(parsed.count||0)))throw new Error("srsNewDaily");}
      if(next.srsSession!==undefined){const parsed=JSON.parse(next.srsSession);if(!parsed||typeof parsed!=="object"||!Array.isArray(parsed.queue)||parsed.queue.length>1000||parsed.queue.some(x=>typeof x!=="string"))throw new Error("srsSession");}
      for(const key of ["srsDailyCap","srsLimit"]){if(next[key]!==undefined&&!([10,20,30,50].includes(Number(next[key]))))throw new Error(key);}
      if(next.srsDirection!==undefined&&!(["zh-es","es-zh","mixed"].includes(next.srsDirection)))throw new Error("srsDirection");
    }catch{alert("La estructura de la copia está dañada. No se ha modificado el progreso.");return;}
    if(!confirm(`Se restaurará el progreso de la copia del ${backup.exportedAt||"fecha desconocida"}. Los datos actuales de este navegador se sustituirán. ¿Continuar?`))return;
    const previous={};try{for(const key of BACKUP_KEYS)previous[key]=localStorage.getItem(key);for(const key of BACKUP_KEYS){if(Object.prototype.hasOwnProperty.call(backup.data,key))localStorage.setItem(key,backup.data[key]);else localStorage.removeItem(key);}}
    catch{try{for(const key of BACKUP_KEYS){if(previous[key]===null)localStorage.removeItem(key);else localStorage.setItem(key,previous[key]);}}catch(rollbackError){console.error("No se pudo revertir completamente la restauración",rollbackError)}alert("No se pudo restaurar la copia. Se ha intentado conservar el progreso que ya tenías.");return;}
    location.reload();
  };reader.readAsText(file);
}
const backupInput=$("backupFile");if(backupInput)backupInput.addEventListener("change",e=>{restaurarProgreso(e.target.files?.[0]);e.target.value=""});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("topicMenu")?.removeAttribute("open")});
document.addEventListener("click",e=>{const menu=$("topicMenu");if(menu?.open&&!menu.contains(e.target))menu.removeAttribute("open")});

