function validar(){
    const idade = Number(document.getElementById('idade').value);
    const nivel = Number(document.getElementById('nivel').value);
    const msg = document.getElementById('mensagem1');

    if (idade >= 16 && nivel > 5){
        msg.innerText = "Inscrição aceita: Categoria PRO";
        msg.style.color = "green"; 
    } else if(idade >= 16 && nivel <= 5){
        msg.innerText = "Inscrição aceita: Categoria Iniciante";
        msg.style.color = "blue";
    } else {
        msg.innerText = "Inscrição recusada: Idade mínima 16 anos";
        msg.style.color = "red";
    }
}

// DESAFIO 1
function validar1(){
    const senha1 = document.getElementById('senha1').value;
    const senha2 = document.getElementById('senha2').value;
    const msg = document.getElementById('mensagem2');

    if (senha1.length >= 8){
        if (senha1 === senha2){
            msg.innerText = "Senha válida";
            msg.style.color = "green";
        } else {
            msg.innerText = "Suas senhas não correspondem";
            msg.style.color = "red";
        }
    } else {
        msg.innerText = "Sua senha deve ter no mínimo 8 caracteres";
        msg.style.color = "red";
    }
}

// DESAFIO 2
function validar2(){
    const idade = Number(document.getElementById('idade').value);
    const estudante = document.getElementById('studant').checked;
    const msg = document.getElementById('mensagem3');

    if (estudante || idade >= 60) {
        msg.innerText = "Você terá desconto!";
        msg.style.color = "green";
    } else {
        msg.innerText = "Você não terá desconto";
        msg.style.color = "black";
    }
}

// DESAFIO 3
function validar3(){
    const nome = document.getElementById('nome').value;
    const idade = document.getElementById('idade').value;
    const nivel = document.getElementById('nivel').value;
    const msg = document.getElementById('mensagem4');

    if (nome === "" || idade === "" || nivel === "") {
        msg.innerText = "Erro: Preencha nome, idade e nível";
        msg.style.color = "red";
        return false;
    } else {
        msg.innerText = "Inscrição válida";
        msg.style.color = "blue";
    }

    return true;
}

// Validar tudo
function validarTudo(){
    validar();
    validar1();
    validar2();
    validar3();
}