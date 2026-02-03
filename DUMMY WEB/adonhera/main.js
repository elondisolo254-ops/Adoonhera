document.querySelectorAll('.filters button').forEach(btn=>{
    btn.onclick=()=>{
    let filter=btn.dataset.filter
    document.querySelectorAll('.item').forEach(item=>{
    item.style.display = filter==='all' || item.classList.contains(filter)
    ? 'block':'none'
    })
    }
    })
    
    
    // simple scroll animation
    window.addEventListener('scroll',()=>{
    document.querySelectorAll('.item').forEach(el=>{
    let pos=el.getBoundingClientRect().top
    if(pos<window.innerHeight-50){
    el.style.opacity=1
    el.style.transform='translateY(0)'
    }
    })
    })