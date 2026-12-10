const raiz = document.documentElement
const botaoTema = document.querySelector('#btn-tema')
const botaoMenu = document.querySelector('#btn-menu')
const menu = document.querySelector('#menu-principal')

function aplicarTema(tema) {
    raiz.dataset.tema = tema
    if (botaoTema) {
        botaoTema.setAttribute('aria-pressed', String(tema === 'escuro'))
        botaoTema.textContent = tema === 'escuro' ? '☀️ Tema claro' : '🌙 Tema escuro'
    }
    localStorage.setItem('tema', tema)
}

if (botaoTema) {
    botaoTema.addEventListener('click', () => {
        aplicarTema(raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro')
    })
}
aplicarTema(localStorage.getItem('tema') || 'claro')

if (botaoMenu && menu) {
    function ajustarMenu() {
        if (window.innerWidth <= 760) {
            menu.setAttribute('hidden', '')
            botaoMenu.setAttribute('aria-expanded', 'false')
        } else {
            menu.removeAttribute('hidden')
            botaoMenu.setAttribute('aria-expanded', 'true')
        }
    }

    botaoMenu.addEventListener('click', () => {
        const aberto = botaoMenu.getAttribute('aria-expanded') === 'true'
        botaoMenu.setAttribute('aria-expanded', String(!aberto))
        menu.toggleAttribute('hidden', aberto)
    })

    window.addEventListener('resize', ajustarMenu)
    ajustarMenu()
}

const formulario = document.querySelector('#form-contato')

if (formulario) {
    const campos = formulario.querySelectorAll('input, select, textarea')
    const mensagem = document.querySelector('#mensagem-formulario')

    function validarCampo(campo) {
        const valido = campo.checkValidity()
        campo.setAttribute('aria-invalid', String(!valido))
        const erro = document.querySelector(`#erro-${campo.id}`)
        if (erro) {
            if (valido) {
                erro.textContent = ''
            } else if (campo.validity.valueMissing) {
                erro.textContent = 'Preencha este campo.'
            } else if (campo.validity.tooShort) {
                erro.textContent = `Digite pelo menos ${campo.minLength} caracteres.`
            } else if (campo.validity.typeMismatch || campo.validity.patternMismatch) {
                erro.textContent = 'Confira o formato informado.'
            } else {
                erro.textContent = 'Verifique este campo.'
            }
        }
        return valido
    }

    campos.forEach((campo) => {
        campo.addEventListener('input', () => validarCampo(campo))
        campo.addEventListener('change', () => validarCampo(campo))
    })

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault()
        let valido = true
        campos.forEach((campo) => {
            if (!validarCampo(campo)) valido = false
        })

        if (valido) {
            mensagem.textContent = 'Mensagem validada! Este formulário é demonstrativo e não envia os dados.'
            formulario.reset()
            campos.forEach((campo) => {
                campo.setAttribute('aria-invalid', 'false')
                const erro = document.querySelector(`#erro-${campo.id}`)
                if (erro) erro.textContent = ''
            })
        } else {
            mensagem.textContent = 'Confira os campos destacados antes de continuar.'
            formulario.querySelector('[aria-invalid="true"]').focus()
        }
    })
}
