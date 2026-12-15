const cadastrarUsuario = () => {
    const valorNome = document.getElementById('nome').value;
    const valorNascimento = document.getElementById('nascimento').value;
    const valorRg = document.getElementById('rg').value;
    const valorCpf = document.getElementById('cpf').value;
    const valorEndereco = document.getElementById('endereco').value;
    const valorBairro = document.getElementById('bairro').value;
    const valorCep = document.getElementById('cep').value;
    const valorCidade = document.getElementById('cidade').value;
    const valorEstado = document.getElementById('estado').value;
    const valorPais = document.getElementById('pais').value;
    const valorEmail = document.getElementById('email').value;
    const valorSenha = document.getElementById('senha').value;
    const valorConfirmarSenha = document.getElementById('confirmar_senha').value;

    if (valorSenha !== valorConfirmarSenha) {
        alert('As senhas não conferem.');
        return false;
    }

    const listaRecuperada = JSON.parse(localStorage.getItem('usuarios') || '[]');

    const emailJaCadastrado = listaRecuperada.some((user) => user.email === valorEmail);
    if (emailJaCadastrado) {
        alert('Este e-mail já está cadastrado.');
        return false;
    }

    const novaLista = [...listaRecuperada,
    {
        nome: valorNome,
        nascimento: valorNascimento,
        rg: valorRg,
        cpf: valorCpf,
        endereco: valorEndereco,
        bairro: valorBairro,
        cep: valorCep,
        cidade: valorCidade,
        estado: valorEstado,
        pais: valorPais,
        email: valorEmail,
        senha: valorSenha,
        confirmar_senha: valorConfirmarSenha
    }];
    localStorage.setItem('usuarios', JSON.stringify(novaLista));
    return true;
};
