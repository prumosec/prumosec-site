{
const SETS={
 geral:[
  "E-mail e acessos externos exigem segundo fator de autenticação para todos?",
  "Quando alguém sai da empresa, os acessos são removidos no mesmo dia?",
  "O backup foi testado nos últimos seis meses e tem cópia fora da rede?",
  "A equipe confirma por outro canal qualquer pedido de troca de dados bancários?",
  "Existe regra escrita sobre uso de ChatGPT e outras IAs com dados da empresa?",
  "Computadores têm disco criptografado e antivírus ou EDR gerenciado?",
  "Está claro quem acionar e o que fazer nas primeiras 72 horas de um incidente?",
  "Sistemas e computadores recebem atualizações de forma regular?",
  "A empresa já fez algum teste de phishing ou pentest no último ano?",
  "Existe alguém responsável por segurança da informação, mesmo que em parte do tempo?"
 ],
 advocacia:[
  "E-mail e acessos externos exigem segundo fator de autenticação para todos?",
  "Quando alguém sai do escritório, os acessos são removidos no mesmo dia?",
  "O backup foi testado nos últimos seis meses e tem cópia fora da rede?",
  "A equipe confirma por outro canal qualquer pedido de troca de dados bancários?",
  "Existe regra escrita sobre uso de ChatGPT e outras IAs com documentos de clientes?",
  "Os notebooks têm disco criptografado e antivírus gerenciado?",
  "Está claro quem acionar e o que fazer nas primeiras 72 horas de um incidente?",
  "As pastas de clientes têm acesso restrito por equipe ou por caso?",
  "Sistemas e computadores recebem atualizações de forma regular?",
  "O escritório conseguiria responder hoje a um questionário de segurança de um cliente?"
 ]
};
const kind=document.body.dataset.quiz==='advocacia'?'advocacia':'geral';
const Q=SETS[kind], org=kind==='advocacia'?'o escritório':'a empresa';
const quiz=document.getElementById('quiz');
quiz.innerHTML=Q.map((t,i)=>`<div class="q" role="radiogroup" aria-label="${t}"><p>${t}</p><div class="opts"><input type="radio" name="q${i}" id="q${i}s" value="1"><label class="s" for="q${i}s">Sim</label><input type="radio" name="q${i}" id="q${i}n" value="0"><label class="n" for="q${i}n">Não</label></div></div>`).join('');
const sc=document.getElementById('sc'),br=document.getElementById('br'),vd=document.getElementById('vd'),ad=document.getElementById('ad');
const first=ad.textContent;
function upd(){
 let yes=0,ans=0;
 Q.forEach((_,i)=>{const c=document.querySelector(`input[name=q${i}]:checked`);if(c){ans++;yes+=+c.value}});
 sc.textContent=yes;br.style.width=(yes*10)+'%';
 br.style.background=yes>=8?'var(--blue)':yes>=5?'var(--ink)':'var(--red)';
 if(!ans){vd.textContent='Responda às perguntas ao lado';ad.textContent=first;return}
 if(ans<Q.length){vd.textContent=`${ans} de ${Q.length} respondidas`;ad.textContent='Continue: o resultado final aparece quando todas estiverem respondidas.';return}
 if(yes>=8){vd.textContent='Base sólida';ad.textContent=`Os controles essenciais existem. O próximo passo é testar se funcionam sob pressão e documentar para clientes e auditores.`}
 else if(yes>=5){vd.textContent='Exposição relevante';ad.textContent=`Há controles importantes, mas as lacunas são exatamente as que os ataques exploram. Um diagnóstico define a ordem certa das correções.`}
 else{vd.textContent='Risco alto';ad.textContent=`Um incidente hoje provavelmente pegaria ${org} sem defesa e sem plano. Poucas medidas bem escolhidas já reduzem muito esse risco.`}
}
quiz.addEventListener('change',upd);
document.getElementById('rs').addEventListener('click',()=>{quiz.querySelectorAll('input').forEach(e=>e.checked=false);upd()});
document.getElementById('cp').addEventListener('click',async()=>{
 const ok=document.getElementById('cp-ok');
 try{await navigator.clipboard.writeText(document.getElementById('mail').textContent);ok.textContent='E-mail copiado'}
 catch(e){ok.textContent='Selecione o endereço acima para copiar'}
});
upd();
}
