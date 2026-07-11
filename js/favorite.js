const favoriteList = document.getElementById("favorite-list");

const anime = [

{

title:"五等分の花嫁",

image:"img/gotoubun.jpg",

link:"detail.html"

},

{

title:"君のことが大大大大大好きな100人の彼女",

image:"img/100kano.jpg",

link:"detail2.html"

},

{

title:"涼宮ハルヒの憂鬱",

image:"img/haruhi.jpg",

link:"detail3.html"

}

];

anime.forEach(function(item,index){

if(localStorage.getItem("favorite"+index)==="true"){

favoriteList.innerHTML+=`

<div class="card">

<img src="${item.image}">

<h3>${item.title}</h3>

<a href="${item.link}">詳しく見る</a>

</div>

`;

}

});

if(favoriteList.innerHTML===""){

favoriteList.innerHTML="<h3>お気に入り作品はありません。</h3>";

}