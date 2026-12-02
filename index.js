
const prompt = require("prompt-sync")()

function cadastrarCompromisso() {
    const nome = prompt("Qual é o compromisso? ")
    const horario = prompt("Qual é o horário? ")
    const local = prompt("Qual é o local? ")

    return [nome, horario, local]
}

function verificarCompromissos() {
    console.log("=== GERENCIADOR DE HORÁRIOS ===")

    console.log("CADASTRO DO PRIMEIRO COMPROMISSO")
    const compromisso1 = cadastrarCompromisso()

    console.log("CADASTRO DO SEGUNDO COMPROMISSO")
    const compromisso2 = cadastrarCompromisso()

    console.log()
    console.log("======= SEUS COMPROMISSOS =======")

    console.log("COMPROMISSO 1")
    console.log("Nome:", compromisso1[0])
    console.log("Horário:", compromisso1[1])
    console.log("Local:", compromisso1[2])

    console.log()

    console.log("COMPROMISSO 2")
    console.log("Nome:", compromisso2[0])
    console.log("Horário:", compromisso2[1])
    console.log("Local:", compromisso2[2])

    return [compromisso1, compromisso2]
}

verificarCompromissos()
