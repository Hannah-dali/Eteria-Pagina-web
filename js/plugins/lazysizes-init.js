
document.addEventListener('lazyloaded', function(e){
  try {
    e.target.classList.add('is-loaded');
  } catch (err) {
  }
});

document.addEventListener('lazybeforeunveil', function(e){
  var img = e.target;
  if(!img) return;
 
  if(img.dataset && img.dataset.srcset && !img.getAttribute('srcset')){
    img.setAttribute('srcset', img.dataset.srcset);
  }
});
