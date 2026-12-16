const copy=document.querySelector('#copy');
copy.onclick=async()=>{try{await navigator.clipboard.writeText(document.querySelector('dialog a').href);copy.textContent='복사 완료'}catch{copy.textContent='위 링크를 길게 눌러 복사하세요'}};
const inputs=[...document.querySelectorAll('aside input')];
function calc(){const [price,travel,cost]=inputs.map(i=>i.valueAsNumber);document.querySelector('#result').textContent=inputs.every(i=>i.value!==''&&i.valueAsNumber>=0)?(price-travel-cost).toLocaleString('ko-KR')+'원':'0 이상의 금액을 입력하세요'}
if(inputs.length){inputs.forEach(i=>i.oninput=calc);calc()}
