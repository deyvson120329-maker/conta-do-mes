// Lista só o que mudou entre a conta de antes e a de depois: [[caminho], valor] ou undefined para apagar.
// Assim dois celulares podem mexer na mesma conta sem um apagar o que o outro fez.
const mapa=x=>x&&typeof x==='object'&&!Array.isArray(x);
export function dif(a,b,p=[]){const l=[];for(const k of new Set([...Object.keys(a),...Object.keys(b)])){if(b[k]===undefined){if(a[k]!==undefined)l.push([[...p,k],undefined])}else if(mapa(a[k])&&mapa(b[k])&&Object.keys(b[k]).length)l.push(...dif(a[k],b[k],[...p,k]));else if(JSON.stringify(a[k])!==JSON.stringify(b[k]))l.push([[...p,k],b[k]])}return l}
