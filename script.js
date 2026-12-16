/*
 * Password Generator
 * Gera uma senha com o tamanho e os tipos de caractere escolhidos
 * (maiúsculas, minúsculas, números, símbolos) e copia para a área de transferência.
 */

// Elementos da tela
const resultEl = document.getElementById('result')
const lengthEl = document.getElementById('length')
const uppercaseEl = document.getElementById('uppercase')
const lowercaseEl = document.getElementById('lowercase')
const numbersEl = document.getElementById('numbers')
const symbolsEl = document.getElementById('symbols')
const generateEl = document.getElementById('generate')
const clipboardEl = document.getElementById('clipboard')

// Liga cada tipo de caractere à função que sorteia um caractere daquele tipo
const randomFunc = {
    lower: getRandomLower,
    upper: getRandomUpper,
    number: getRandomNumber,
    symbol: getRandomSymbol
}

// Copia a senha gerada (se houver) para a área de transferência
clipboardEl.addEventListener('click', () => {
    const password = resultEl.innerText;
    if (!password) {
        return;
    }
    navigator.clipboard.writeText(password);
    alert('Password copied to clipboard!')
})

// Lê as opções da tela e mostra a senha gerada
generateEl.addEventListener('click', () => {
    const length = +lengthEl.value          // o "+" converte o texto do input em número
    const hasLower = lowercaseEl.checked
    const hasUpper = uppercaseEl.checked
    const hasNumber = numbersEl.checked
    const hasSymbol = symbolsEl.checked

    resultEl.innerText = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length)
})

/*
 * Monta a senha alternando entre os tipos marcados
 * (ex.: minúscula, maiúscula, número, símbolo, minúscula, ...)
 * e corta no tamanho pedido.
 */
function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = ''
    // true/false somam como 1/0: quantos tipos estão marcados
    const typesCount = lower + upper + number + symbol
    // Lista só dos tipos marcados, ex.: [{lower: true}, {number: true}]
    const typesArr = [{lower}, {upper}, {number}, {symbol}].filter(item => Object.values(item)[0])

    // Nenhum tipo marcado: não há o que gerar
    if(typesCount === 0) {
        return ''
    }

    // Cada volta do laço adiciona um caractere de cada tipo marcado
    for(let i = 0; i < length; i += typesCount) {
        typesArr.forEach(type => {
            const funcName = Object.keys(type)[0]
            generatedPassword += randomFunc[funcName]()
        })
    }

    // A última volta pode passar do tamanho; corta o excesso
    const finalPassword = generatedPassword.slice(0, length)

    return finalPassword
}

// Sorteios usando a tabela de caracteres (códigos ASCII):
// 97–122 = a–z, 65–90 = A–Z, 48–57 = 0–9
function getRandomLower() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97)
}

function getRandomUpper() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65)
}

function getRandomNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48)
}

function getRandomSymbol() {
    const symbols = '!@#$%^&*(){}[]=<>/,.'
    return symbols[Math.floor(Math.random() * symbols.length)]
}
