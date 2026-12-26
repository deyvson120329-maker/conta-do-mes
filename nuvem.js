// Liga o app ao Firebase. Quem pode ver as contas é decidido em Firestore > Regras, no console do Firebase.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,setDoc,deleteDoc,onSnapshot} from 'https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js';
import {config} from './config.js';

const app=initializeApp(config),auth=getAuth(app);auth.languageCode='pt-BR';
const fs=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
const db={
 collection:p=>({onSnapshot:(ok,erro)=>onSnapshot(collection(fs,p),{includeMetadataChanges:true},ok,erro)}),
 doc:p=>({set:o=>setDoc(doc(fs,p),o),delete:()=>deleteDoc(doc(fs,p))})
};
const entrar=()=>{const g=new GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});return signInWithPopup(auth,g)};
onAuthStateChanged(auth,u=>u?contas.dentro(db,u.email,()=>signOut(auth)):contas.fora(entrar));
