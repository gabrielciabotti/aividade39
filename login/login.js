const validarLogin = () => {
    const emailDigitado = document.getElementById('email').value.trim();
    const senhaDigitada = document.getElementById('senha').value;

    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];

    const usuarioEncontrado = usuariosSalvos.find(
        (user) => user.email === emailDigitado && user.senha === senhaDigitada
    );

    if (usuarioEncontrado) {
        localStorage.setItem('usuarioLogado', JSON.stringify({
            nome: usuarioEncontrado.nome,
            email: usuarioEncontrado.email
        }));
        alert(`Bem-vindo(a), ${usuarioEncontrado.nome}!`);
        window.location.href = '../index.html';
    } else {
        alert('E-mail ou senha incorretos.');
    }
};
