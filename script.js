// =====================================
// ALERTA DO BOTÃO
// =====================================

// FUNÇÃO
function mensagem(){

    // ALERTA
    alert("Bem-vindo ao mundo gamer!")



    // TROCAR TEXTO
    document.getElementById("texto").innerHTML =

    "Você iniciou sua aventura!"


    
    // TROCAR COR DO TITULO
    document.getElementById("titulo").style.color =

    "orange"

}





// =====================================
// MENU DROPDOWN
// =====================================

// PEGANDO A DIV DROPDOWN
let dropdown = document.querySelector(".dropdown")



// PEGANDO O SUBMENU
let submenu = document.getElementById("submenu")





// =====================================
// MOSTRAR MENU
// =====================================

// QUANDO PASSAR O MOUSE
dropdown.addEventListener("mouseover", function(){

    // MOSTRAR MENU
    submenu.style.display = "flex"

})





// =====================================
// ESCONDER MENU
// =====================================

// QUANDO SAIR COM O MOUSE
dropdown.addEventListener("mouseout", function(){

    // ESCONDER MENU
    submenu.style.display = "none"

})





// =====================================
// TROCAR JOGO
// =====================================

// A FUNÇÃO RECEBE:
// imagem
// titulo
// descricao

function trocarJogo(imagem, titulo, descricao){

    // =====================================
    // TROCAR IMAGEM
    // =====================================

    // PEGA A IMAGEM PELO ID
    // E ALTERA O SRC

    document.getElementById("imagem").src = imagem





    // =====================================
    // TROCAR TITULO
    // =====================================

    // ALTERA O TEXTO DO TITULO

    document.getElementById("titulo").innerHTML = titulo





    // =====================================
    // TROCAR DESCRIÇÃO
    // =====================================

    // ALTERA O TEXTO

    document.getElementById("texto").innerHTML = descricao

}