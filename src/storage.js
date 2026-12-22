const KEY="luck-engine-save-v1";
export function loadSave(){try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch{return null}}
export function saveGame(state){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(error){console.warn("Save unavailable",error)}}
export function clearSave(){try{localStorage.removeItem(KEY)}catch(error){console.warn("Could not clear save",error)}}