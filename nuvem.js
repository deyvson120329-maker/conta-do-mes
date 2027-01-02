// Liga o app ao Firebase. Quem pode ver as contas é decidido em Firestore > Regras, no console do Firebase.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,setDoc,updateDoc,deleteField,FieldPath,getDoc,deleteDoc,onSnapshot,query,where} from 'https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js';
import {config} from './config.js?v=25';
import {dif} from './dif.js?v=25';

const app=initializeApp(config),auth=getAuth(app);auth.languageCode='pt-BR';
const fs=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
const db={
 collection:p=>({onSnapshot:(ok,erro)=>onSnapshot(query(collection(fs,p),where('k','in',['bill','renda','senha','quem'])),{includeMetadataChanges:true},ok,erro)}),
 doc:p=>({get:async()=>(await getDoc(doc(fs,p))).data(),set:(o,was)=>{if(!was)return setDoc(doc(fs,p),o);const l=dif(was,o);return l.length?updateDoc(doc(fs,p),...l.flatMap(([c,v])=>[new FieldPath(...c),v===undefined?deleteField():v])):Promise.resolve()},delete:()=>deleteDoc(doc(fs,p))})
};
const entrar=()=>{const g=new GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});return signInWithPopup(auth,g)};
onAuthStateChanged(auth,u=>u?contas.dentro(db,u.email,()=>signOut(auth),{id:u.uid,nome:u.displayName}):contas.fora(entrar));
