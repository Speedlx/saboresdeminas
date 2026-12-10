const lista = document.querySelector('#lista-pratos')
const resumo = document.querySelector('#resumo-catalogo')
const mensagemVazia = document.querySelector('#mensagem-vazia')
const filtros = document.querySelector('#filtros-catalogo')
const modelo = document.querySelector('#modelo-prato')
const campoCategoria = document.querySelector('#categoria-prato')
const botoesCategoria = document.querySelector('#botoes-categoria')
const dialogo = document.querySelector('#detalhe-prato')
const imagemDetalhe = document.querySelector('#imagem-detalhe')
const tituloDetalhe = document.querySelector('#titulo-detalhe')
const textoDetalhe = document.querySelector('#texto-detalhe')
const fecharDetalhe = document.querySelector('#fechar-detalhe')

let pratos = []
let favoritos = new Set()
let categoriaAtiva = 'todas'

try {
    favoritos = new Set(JSON.parse(localStorage.getItem('favoritos-pratos') || '[]'))
} catch (erro) {
    favoritos = new Set()
}

async function carregar() {
    try {
        const resposta = await fetch('dados.json')
        if (!resposta.ok) throw new Error('Falha ao carregar o arquivo JSON.')

        pratos = await resposta.json()
        const categorias = [...new Set(pratos.map((prato) => prato.categoria))].sort()

        for (const categoria of categorias) {
            const opcao = document.createElement('option')
            opcao.value = categoria
            opcao.textContent = categoria
            campoCategoria.append(opcao)

            const botao = document.createElement('button')
            botao.type = 'button'
            botao.dataset.categoria = categoria
            botao.setAttribute('aria-pressed', 'false')
            botao.textContent = categoria
            botoesCategoria.append(botao)
        }

        mostrar()
    } catch (erro) {
        resumo.textContent = 'Não foi possível carregar o catálogo. Abra o site pelo GitHub Pages ou pelo Live Server.'
        lista.replaceChildren()
    }
}

function criarCartao(prato) {
    const cartao = modelo.content.firstElementChild.cloneNode(true)
    cartao.dataset.id = prato.id
    cartao.dataset.categoria = prato.categoria

    cartao.querySelector('.categoria-cartao').textContent = prato.categoria
    cartao.querySelector('.nome-cartao').textContent = prato.nome
    cartao.querySelector('.ingredientes-cartao').textContent =
        `Ingredientes: ${prato.ingredientes.join(', ')}`
    cartao.querySelector('.tempo-cartao').textContent =
        prato.tempoPreparo === 0 ? 'Produto artesanal' : `Tempo aproximado: ${prato.tempoPreparo} minutos`
    cartao.querySelector('.local-cartao').textContent =
        `${prato.tradicional ? 'Receita tradicional · ' : ''}${prato.local.regiao} — ${prato.local.estado}`
    cartao.querySelector('.tags-cartao').textContent =
        `Características: ${prato.tags.join(', ')}`

    const botaoFavorito = cartao.querySelector('.botao-favorito')
    const favorito = favoritos.has(prato.id)
    botaoFavorito.setAttribute('aria-pressed', String(favorito))
    botaoFavorito.textContent = favorito ? '★ Favorito' : '☆ Favoritar'

    return cartao
}

function mostrar() {
    const dados = new FormData(filtros)
    const busca = dados.get('busca').toLowerCase()
    const categoriaSelect = dados.get('categoria')
    const ordem = dados.get('ordem')

    const visiveis = pratos
        .filter((prato) => {
            const texto = `${prato.nome} ${prato.ingredientes.join(' ')} ${prato.tags.join(' ')}`.toLowerCase()
            return texto.includes(busca)
        })
        .filter((prato) => categoriaAtiva === 'todas' || prato.categoria === categoriaAtiva)
        .filter((prato) => categoriaSelect === '' || prato.categoria === categoriaSelect)
        .sort((a, b) => ordem === 'tempo'
            ? a.tempoPreparo - b.tempoPreparo
            : a.nome.localeCompare(b.nome, 'pt-BR'))

    lista.replaceChildren(...visiveis.map(criarCartao))
    resumo.textContent = `${visiveis.length} prato(s) encontrado(s).`
    mensagemVazia.hidden = visiveis.length !== 0
}

botoesCategoria.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button[data-categoria]')
    if (!botao) return

    categoriaAtiva = botao.dataset.categoria
    botoesCategoria.querySelectorAll('button[data-categoria]').forEach((item) => {
        const ativo = item === botao
        item.classList.toggle('ativo', ativo)
        item.setAttribute('aria-pressed', String(ativo))
    })

    campoCategoria.value = ''
    mostrar()
})

lista.addEventListener('click', (evento) => {
    const cartao = evento.target.closest('.cartao-catalogo')
    if (!cartao) return
    const prato = pratos.find((item) => item.id === Number(cartao.dataset.id))
    if (!prato) return

    if (evento.target.closest('.botao-favorito')) {
        if (favoritos.has(prato.id)) favoritos.delete(prato.id)
        else favoritos.add(prato.id)

        localStorage.setItem('favoritos-pratos', JSON.stringify([...favoritos]))
        mostrar()
    }

    if (evento.target.closest('.botao-detalhe')) {
        imagemDetalhe.setAttribute('src', prato.foto)
        imagemDetalhe.setAttribute('alt', `Imagem de ${prato.nome}`)
        tituloDetalhe.textContent = prato.nome
        textoDetalhe.textContent = `${prato.ingredientes.join(', ')}. ${prato.tags.join(', ')}.`
        dialogo.showModal()
    }
})

fecharDetalhe.addEventListener('click', () => dialogo.close())
filtros.addEventListener('submit', (evento) => evento.preventDefault())
filtros.addEventListener('input', mostrar)
filtros.addEventListener('change', () => {
    categoriaAtiva = 'todas'
    const todos = botoesCategoria.querySelector('[data-categoria="todas"]')
    botoesCategoria.querySelectorAll('button[data-categoria]').forEach((item) => {
        const ativo = item === todos
        item.classList.toggle('ativo', ativo)
        item.setAttribute('aria-pressed', String(ativo))
    })
    mostrar()
})

carregar()
