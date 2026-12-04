const S=[["Lead qualification","MEL-VOICE","Converses with the prospect, understands intent, captures basic details, and qualifies the lead","Faster qualification, less manual effort"],
["Application assistance","MEL-VOICE","Guides applicants through forms and captures missing information","Higher completion rates"],
["Document processing","MEL-IDP","Extracts, validates, and cross-matches submitted documents","Fewer manual checks"],
["Due diligence","MEL-DD","Runs business, litigation, and adverse-information checks","Faster, explainable reports"],
["Third-party risk","MEL-TPRM","Scores third parties using public-source data","Earlier risk visibility"],
["Negotiation","MEL-CAB","Negotiates within predefined policies","Consistent commercial outcomes"],
["Decisioning","MEL-CAB","Applies business rules and reasoning to reach a decision","Faster, governed decisions"],
["Follow-up and conversion","MEL-VOICE","Follows up on pending steps until the customer completes","Better conversion"],
["Post-onboarding monitoring","MEL-DD","Refreshes checks on a schedule and flags changes","Ongoing compliance"],
["Exception handling","MEL-CAB","Routes exceptions to people with full context","Fewer stalled cases"]];
const box=document.getElementById('steps'),det=document.getElementById('detail');
S.forEach((s,i)=>{const b=document.createElement('button');b.className='step';b.setAttribute('role','tab');
b.innerHTML='<b>'+(i+1)+'</b>'+s[0];b.onclick=()=>show(i);box.appendChild(b)});
function show(i){const s=S[i];[...box.children].forEach((c,j)=>c.setAttribute('aria-selected',j===i));
det.innerHTML='<div><small>STAGE '+(i+1)+'</small><h3>'+s[0]+'</h3></div><div><small>AGENT</small><span class="tag">'+s[1]+'</span></div><div><small>WHAT THE AGENT DOES</small>'+s[2]+'</div><div class="val"><small>BUSINESS VALUE</small>'+s[3]+'</div>'}
show(0);
