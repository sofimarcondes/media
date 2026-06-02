function validar(){
    //CAPTAR AS VARIÁVEIS
    const idade = document.getElementById("idade").value;
    const nivel = document.getElementById("nivel").value;
    const msg = document.getElementById("mensagem");

    if (idade >= 16 && nivel > 5) {
        msg.innerHTML = "Inscrição aceita: Categoria PRO";
        msg.style.color = "green";
    } else if (idade >= 16 && nivel <= 5) {
        msg.innerHTML = "Inscrição aceita: Categoria Iniciante";
        msg.style.color = "pink";
    } else {
        msg.innerHTML = "Inscrição recusada: Idade mínima de 16 anos";
        msg.style.color = "red";
    }
}
   
function validar1(){
    const senha = document.getElementById("senha").value;
    const comfirmar = document.getElementById("pass").value;
    const msg1 = document.getElementById("mensagem1");

    if (senha.length >= 8 ) {
        if (senha == comfirmar) {
            msg1.innerText = "Senha válida e confirmada!";
            msg1.style.color = "green";
        }
    } else {
        msg1.innerText = "Senha muito curta!";
        msg1.style.color = "red";
    }
}
function validardesafio2(){
    //CAPTAR AS VARIÁVEIS
    function verificar() {
    let idade = document.getElementById("idade").value;
    let estudante = document.getElementById("estudante").checked;

    if (idade > 60 || estudante) {
        document.getElementById("resultado").innerText = "Ganhou desconto!";
    } else {
        document.getElementById("resultado").innerText = "Sem desconto.";
    }
}
}
function validardesafio2(){
    //CAPTAR AS VARIÁVEIS
    function entrar() {
    let nome = document.getElementById("nome").value;
    let idade = document.getElementById("idade").value;

    if (nome == "" || idade < 0) {
        document.getElementById("resultado").innerText = "Erro!";
    } else {
        document.getElementById("resultado").innerText = "Entrada permitida!";
    }
}
}
