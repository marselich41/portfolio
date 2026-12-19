const $=s=>document.querySelector(s), modal=$('#modal'), box=$('#body');
function save(file,content,type='text/plain'){
 const link=document.createElement('a'),url=URL.createObjectURL(new Blob(['\ufeff',content],{type:type+';charset=utf-8'}));link.href=url;link.download=file;link.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
}
document.querySelectorAll('.project').forEach(button=>button.onclick=()=>{
 const id=button.dataset.demo;
 $('#modalTitle').textContent=button.querySelector('.copy b').textContent;
 if(id==='book')box.innerHTML='<iframe title="Запись в студию" src="book.html"></iframe>';
 if(id==='print')printDemo();if(id==='clean')cleanDemo();
 modal.showModal();modal.scrollTop=0
});
$('#close').onclick=()=>modal.close();
modal.onclose=()=>box.replaceChildren();
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
function printDemo(){
box.innerHTML=`<div class="widget"><p>Учебные тарифы. От 50 шт. скидка 10%, от 100 шт. — 15%.</p>
<label>Формат<select id="format"><option value="40">А4 · 210 × 297 мм</option><option value="75" selected>А3 · 297 × 420 мм</option><option value="130">А2 · 420 × 594 мм</option></select></label>
<label>Бумага<select id="paper"><option value="0">Матовая · 150 г/м²</option><option selected value="25">Плотная · 240 г/м²</option><option value="55">Фактурная · 300 г/м²</option></select></label>
<label>Тираж, шт.<input id="qty" type="number" min="1" max="10000" value="50" required></label>
<div class="result" aria-live="polite"><div class="sum">Итого <b id="total"></b></div><p class="details" id="info"></p></div>
<button class="primary" id="save">Скачать расчёт</button></div>`;
const q=$('#qty'),f=$('#format'),p=$('#paper'),out=$('#save'),rub=x=>x.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽';
function recalc(){
 const n=Number(q.value),price=+f.value + +p.value,discount=n>=100?15:n>=50?10:0;
 out.disabled=!q.validity.valid;
 $('#total').textContent=out.disabled?'—':rub(price*n*(100-discount)/100);
 $('#info').textContent=out.disabled?'Укажите целое число от 1 до 10 000.':n+' шт. × '+rub(price)+' · Скидка '+discount+'% ('+rub(price*n*discount/100)+')';
}
[q,p,f].forEach(el=>el.oninput=recalc);recalc();
out.onclick=()=>save('print.txt',['Печать постеров · учебный расчёт',f.selectedOptions[0].text,p.selectedOptions[0].text,$('#info').textContent,'Итого '+$('#total').textContent].join('\r\n'))
}
function cleanDemo(){
box.innerHTML=`<div class="widget"><p>Вставьте по одной заявке в строку. Имя и email разделите точкой с запятой или табуляцией.</p>
<label>Список заявок<textarea spellcheck="false" id="list"></textarea></label>
<button id="reset" class="reset">Вернуть пример</button><div class="result" aria-live="polite"><b id="ok"></b><p class="details" id="errors"></p></div><button id="save" class="primary">Скачать CSV</button></div>`;
const input=$('#list'),out=$('#save');let rows;
function check(){
const seen=new Set(),dups=[],bad=[];rows=[];
input.value.split(/\r?\n/).forEach((line,i)=>{
 if(!line.trim())return;
 const [name,raw,extra]=line.split(/[;\t]/).map(s=>s.trim()),mail=(raw||'').toLowerCase();
 if(extra!==undefined||!name||!/^\S+@[^\s@]+\.[^\s@.]+$/.test(mail)||mail.split('@').length!==2||/^[=+@-]/.test(name)||/^[=+@-]/.test(mail)){bad.push(i+1);return}
 if(seen.has(mail)){dups.push(i+1);return}
 seen.add(mail);rows.push([name,mail])
});
$('#ok').textContent='Готово к выгрузке — '+rows.length;
$('#errors').textContent=[dups.length?'Повторные строки — '+dups.join(', '):'',bad.length?'Проверьте строки — '+bad.join(', '):''].filter(Boolean).join('\n')||(rows.length?'Повторов и ошибок формата нет.':'Добавьте записи для проверки.');
out.disabled=!rows.length}
input.oninput=check;$('#reset').onclick=()=>{input.value='Анна;anna@example.com\nЛев;lev@example.org\nАнна;ANNA@example.com\nНина;nina@\nОлег;oleg@example.net';check()};$('#reset').click();
out.onclick=()=>save('requests.csv',[['Имя','Email'],...rows].map(row=>row.map(v=>'"'+v.replaceAll('"','""')+'"').join(';')).join('\r\n'),'text/csv')
}
