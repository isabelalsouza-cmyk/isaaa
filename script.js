// Função para preencher formulário
const preencherFormulario = (endereco) => {
    document.getElementById("rua").value = endereco.logradouro;
    document.getElementById("bairro").value = endereco.bairro;
    document.getElementById("cidade").value = endereco.localidade;
    document.getElementById("estado").value = endereco.uf;
    document.getElementById("ddd").value = endereco.ddd;

    // Região conforme estado
    const regioes = {
        "Norte": ["AC", "AP", "AM", "PA", "RO", "RR", "TO"],
        "Nordeste": ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"],
        "Centro-Oeste": ["DF", "GO", "MT", "MS"],
        "Sudeste": ["ES", "MG", "RJ", "SP"],
        "Sul": ["PR", "RS", "SC"]
    };
    for (let reg in regioes) {
        if (regioes[reg].includes(endereco.uf)) {
            document.getElementById("regiao").value = reg;
        }
    }
};

// Validação simples do CEP
const cepValido = (cep) => cep.length === 8 && /^[0-9]+$/.test(cep);

// Buscar API ViaCEP
const pesquisarCep = async () => {
    const cep = document.getElementById("cep").value.replace(/\D/g, "");
    if (!cepValido(cep)) {
        alert("CEP inválido! Digite exatamente 8 números.");
        return;
    }

    const url = `https://viacep.com.br/ws/${cep}/json/`;
    const dados = await fetch(url);
    const endereco = await dados.json();

    if (endereco.erro) {
        alert("CEP não encontrado!");
        return;
    }

    preencherFormulario(endereco);
};

document.getElementById("cep").addEventListener("focusout", pesquisarCep);

// Simulação do cadastro
const cadastrar = () => {
    alert("Cadastro realizado com sucesso!");
};
