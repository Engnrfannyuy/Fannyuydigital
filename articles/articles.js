(function(){
  var input=document.getElementById('search');
  var category=document.getElementById('category');
  var cards=Array.prototype.slice.call(document.querySelectorAll('.article-card'));
  var empty=document.getElementById('empty');
  function filter(){
    var query=input.value.trim().toLowerCase();
    var selected=category.value;
    var visible=0;
    cards.forEach(function(card){
      var matchesText=card.textContent.toLowerCase().indexOf(query)!==-1;
      var matchesCategory=selected==='all'||card.dataset.category===selected;
      var show=matchesText&&matchesCategory;
      card.hidden=!show;
      if(show)visible++;
    });
    empty.hidden=visible!==0;
  }
  input.addEventListener('input',filter);
  category.addEventListener('change',filter);
})();
