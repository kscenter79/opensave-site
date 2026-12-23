
document.querySelectorAll('[data-open-consult]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();document.getElementById('consultModal').classList.add('open')}));
document.querySelectorAll('[data-close-consult]').forEach(b=>b.addEventListener('click',()=>document.getElementById('consultModal').classList.remove('open')));
document.getElementById('consultModal')?.addEventListener('click',e=>{if(e.target.id==='consultModal')e.currentTarget.classList.remove('open')});

document.querySelectorAll('.brand-form').forEach(form => {
  const interestBoxes = [...form.querySelectorAll('input[name="interest[]"]')];
  if (!interestBoxes.length) return;

  const validateInterests = () => {
    const valid = interestBoxes.some(input => input.checked);
    interestBoxes[0].setCustomValidity(valid ? '' : '문의 분야를 하나 이상 선택해주세요.');
    return valid;
  };

  interestBoxes.forEach(input => input.addEventListener('change', validateInterests));
  form.addEventListener('submit', event => {
    if (!validateInterests()) {
      event.preventDefault();
      interestBoxes[0].reportValidity();
    }
  });
});

// 모바일에서는 첫 화면을 가리지 않도록 빠른 연락 버튼을 스크롤 후 표시합니다.
const floatingContact = document.querySelector('.brand-floating');
if (floatingContact) {
  const mobileQuery = window.matchMedia('(max-width: 680px)');
  const updateFloatingContact = () => {
    if (!mobileQuery.matches) {
      floatingContact.classList.add('is-visible');
      return;
    }
    const threshold = Math.min(620, window.innerHeight * 0.72);
    floatingContact.classList.toggle('is-visible', window.scrollY > threshold);
  };
  updateFloatingContact();
  window.addEventListener('scroll', updateFloatingContact, {passive: true});
  mobileQuery.addEventListener?.('change', updateFloatingContact);
}

document.querySelectorAll('.floating').forEach(floating => {
  const updateFloating = () => {
    const threshold = Math.min(620, window.innerHeight * 0.72);
    floating.classList.toggle('is-visible', window.scrollY > threshold);
  };
  updateFloating();
  window.addEventListener('scroll', updateFloating, {passive: true});
});

// 문자 버튼: 기기별 형식에 맞춰 문의 양식을 미리 채웁니다.
(function(){
  var ios=/iPhone|iPad|iPod/i.test(navigator.userAgent);
  var defaultBody='[오픈세이브 상담]\n지역: \n업종: \n필요한 장비: ';
  document.querySelectorAll('a[href^="sms:"]').forEach(function(a){
    var num=a.getAttribute('href').replace(/^sms:/,'').split(/[?&]/)[0];
    var body=a.getAttribute('data-sms-body')||defaultBody;
    a.setAttribute('href','sms:'+num+(ios?'&':'?')+'body='+encodeURIComponent(body));
  });
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.getAttribute('data-copy');
      var done=function(){b.textContent='번호를 복사했습니다 · '+t;b.classList.add('is-done');};
      if(navigator.clipboard){navigator.clipboard.writeText(t).then(done,done);}else{done();}
    });
  });
})();
