const search = document.getElementById("search");

const cards = document.querySelectorAll(".card");

search.addEventListener("keyup", function(){

    const keyword = search.value.toLowerCase();

    cards.forEach(function(card){

        const title = card.dataset.title.toLowerCase();

        if(title.includes(keyword)){

            card.style.display = "block";

        }else{

            card.style.display = "none";

        }

    });

});
const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach(function(button,index){

    const key = "favorite" + index;

    if(localStorage.getItem(key)==="true"){

        button.textContent="❤️ お気に入り済み";
        button.classList.add("favorite");

    }

    button.addEventListener("click",function(){

        if(localStorage.getItem(key)==="true"){

            localStorage.removeItem(key);

            button.textContent="♡ お気に入り";

            button.classList.remove("favorite");

        }else{

            localStorage.setItem(key,"true");

            button.textContent="❤️ お気に入り済み";

            button.classList.add("favorite");

        }

    });

});