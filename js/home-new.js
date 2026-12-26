(function(){
var $=function(i){return document.getElementById(i)};
var S=[['Dashboard','images/screens/01-dashboard-1600.webp','Sales, cash, bank and low stock on one screen.'],
['New sale','images/screens/02-new-sale-1600.webp','Pick the customer and items; tax and round-off are done for you.'],
['Invoice','images/screens/03-invoice-800.webp','A proper GST invoice, to print or save as PDF.'],
['Parties','images/screens/05-parties-800.webp','Who owes what, always current.'],
['Ledger','images/screens/06-ledger-800.webp','A statement of account for any party.'],
['Balance sheet','images/screens/08-balance-sheet-800.webp','Trial Balance, Profit & Loss and Balance Sheet (Premium).'],
['Cash and bank','images/screens/09-cash-bank-800.webp','Every rupee in and out, in one running record.']];
function show(n){$('shot').src=S[n][1];$('shot').alt=S[n][0]+' screen';$('cap').textContent=S[n][2];[].forEach.call($('list').children,function(t,i){t.setAttribute('aria-selected',i===n)})}
S.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=d[0];b.onclick=function(){show(i)};$('list').appendChild(b)});
show(0);
})();
