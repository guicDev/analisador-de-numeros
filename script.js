var numeros = []

function adicionar() {
    let num = document.getElementById('numerotxt')
    let tabela = document.getElementById('tabelatxt')
    let valor = Number(num.value)

    if (num.value.length == 0) {
        alert('Digite um Número!')
    } else if (valor < 1 || valor > 100) {
        alert('Digite um número entre 1 e 100!')
    } else if (numeros.includes(valor)) {
        alert('Esse número já foi adicionado!')
    } else {
        numeros.push(valor)
        let item = document.createElement('option')
        item.text = `Valor ${valor} adicionado`
        tabela.appendChild(item)
        res.innerHTML = ''
    }

    num.value = ''
    num.focus()

}

function finalizar() {
    let res = document.getElementById('res')

    if (numeros.length == 0) {
        alert('Adicione valres antes de finalizar!')
    } else {
        let total = numeros.length
        let maior = Math.max(...numeros)
        let menor = Math.min(...numeros)
        let soma = numeros.reduce((a, b) => a + b, 0)
        let media = soma / total

        res.innerHTML = "" 
        res.innerHTML += `<p>Total de valores cadastrados: ${total}</p>`
        res.innerHTML += `<p>Maior valor: ${maior}</p>`
        res.innerHTML += `<p>Menor valor: ${menor}</p>`
        res.innerHTML += `<p>Soma dos valores: ${soma}</p>`
        res.innerHTML += `<p>Média dos valores: ${media.toFixed(2)}</p>`
    }

}