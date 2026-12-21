const projectCredits={
 nexa:['Interaction Designer II','2025','frog · Capgemini Invent','B2C · Automotive','Responsive web','11 members','#1000ed','#dbff2e'],
 arena:['Interaction Designer II','2025','frog · Capgemini Invent','B2C · B2B','Responsive web','15 members','#ad1c00','#fff37e'],
 crisis:['UI/UX Designer','2024','TCS Design Studio','B2B · Enterprise SaaS','Android','7 members','#8b1628','#ffcf9c'],
 mr:['UX Research Intern','2020–21','Siemens','Immersive research','MR / VR','—','#422885','#f1ff94'],
 sio:['UI/UX Designer','2021','IIT Delhi','B2C · Concept','Mobile','2 members','#005876','#c4faff'],
 telecom:['Product Designer','2026','Independent','B2C · Telecom','Mobile','Solo','#850e38','#ffcfaa'],
 aspatal:['Product Designer','2026','Independent','B2B · Healthcare','Web','Solo','#005342','#fff067'],
 money:['Product Designer','2026','Independent','B2C · Finance','Web','Solo','#224128','#ddff52'],
 car:['Product Designer','2026','Independent','B2C · Automotive','Web','Solo','#251668','#ffe85e'],
 audio:['Product Designer','2026','Independent','B2C · Music','Web','Solo','#123d30','#77ffc2'],
 bharat:['Product Designer','2026','Independent','B2C · Education','Web','Solo','#551485','#ffccf0'],
 bajaj:['Product Designer','2026','Independent','B2C · Finance','Mobile','Solo','#113770','#98fffe']
};
function introCredits(p){
 const [role,year,org,type,platform,team,bg,accent]=projectCredits[p.id];
 return `<div class="caseTitle credits"><h1>${p.name}</h1><div class="roleStrip" style="background:${bg}"><strong>${role}</strong><time style="color:${accent}">${year}</time></div><div class="creditGrid">${[['Organisation',org],['Product type',type],['Platform',platform],team==='—'?['Duration','Jul 2020 – May 2021']:['Team size',team]].map(([key,value])=>`<div><span>${key}</span><b>${value}</b></div>`).join('')}</div></div>`;
}
