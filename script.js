function move(element,minX,maxX,minY,maxY){

    const x=Math.random()*(maxX-minX)+minX;
    const y=Math.random()*(maxY-minY)+minY;

    element.style.left=x+"px";
    element.style.top=y+"px";
}

/* 蝶 */

document.querySelectorAll(".butterfly").forEach(function(item){

    item.addEventListener("mouseover",function(){

        move(item,50,840,50,430);

    });

});

/* 青い生き物 */

document.querySelectorAll(".foo").forEach(function(item){

    item.addEventListener("mouseover",function(){

        move(item,390,790,180,290);

    });

});