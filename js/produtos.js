const produtos = [
    {
        id: 'sanlimp-1l',
        secao: 'secao-acidos',
        categoria: 'Ácidos para limpeza',
        nome: 'Sanlimp 1 L',
        marca: 'Sanlimp',
        volume: '1 Litro',
        rendimento: 'Até 15 m² por litro (conforme diluição)',
        fragrancia: 'Característica (sem perfume)',
        badge: 'Mais vendido',
        destaque: true,
        precoNumero: 11.82,
        preco: 'R$ 11,82',
        imagem: 'sanlimp_1l.png',
        alt: 'Frasco de 1 litro do Sanlimp',
        descricao: 'Ácido para limpeza pesada. Remove encardidos e sujeira difícil de pisos e azulejos.',
        descricaoCompleta: 'O Sanlimp 1 L é um limpador ácido de alta eficiência desenvolvido para remoção de encardidos profundos, manchas de ferrugem leve, resíduos calcários e sujeiras impregnadas em pisos cerâmicos, azulejos e áreas externas.',
        indicacoes: [
            'Pisos cerâmicos rústicos e antiderrapantes',
            'Azulejos de banheiros e áreas de serviço',
            'Calçadas, quintais e rejuntes encardidos',
            'Remoção de limo e incrustações minerais'
        ],
        modoDeUso: [
            'Molhe previamente a superfície com água limpa.',
            'Dilua 1 parte de Sanlimp em até 5 partes de água (para sujeiras leves) ou 1:2 (para limpeza pesada).',
            'Aplique com vassoura de cerdas firmes, deixe agir de 3 a 5 minutos sem deixar secar.',
            'Esfregue e enxágue abundantemente com água corrente.'
        ],
        cuidados: 'Produto ácido. Utilize luvas de borracha, calçado fechado e mantenha o ambiente ventilado. Não aplicar em mármore, granito, porcelanato polido, alumínio ou superfícies metálicas.',
        especificacoes: {
            'Conteúdo': '1 Litro',
            'Tipo de fórmula': 'Ácida concentrada',
            'Indicação': 'Uso residencial e profissional',
            'Diluição': '1:2 até 1:5'
        }
    },
    {
        id: 'sanlimp-5l',
        secao: 'secao-acidos',
        categoria: 'Ácidos para limpeza',
        nome: 'Sanlimp 5 L',
        marca: 'Sanlimp',
        volume: '5 Litros',
        rendimento: 'Até 75 m² por galão',
        fragrancia: 'Característica (sem perfume)',
        badge: 'Econômico',
        destaque: true,
        precoNumero: 57.40,
        preco: 'R$ 57,40',
        imagem: 'sanlimp_5l.png',
        alt: 'Galão de 5 litros do Sanlimp',
        descricao: 'O mesmo Sanlimp em galão de 5 litros. Mais econômico para quem limpa grandes áreas.',
        descricaoCompleta: 'Versão econômica em galão de 5 litros do consagrado Sanlimp. Ideal para condomínios, empresas de limpeza, oficinas, postos e residências com amplas áreas externas que precisam de desencardimento rápido.',
        indicacoes: [
            'Grandes áreas externas e pátios comerciais',
            'Condomínios, garagens e calçadões',
            'Banheiros coletivos e vestiários cerâmicos',
            'Limpeza periódica de rejuntes e paredes frias'
        ],
        modoDeUso: [
            'Faça um teste prévio em uma pequena área discreta.',
            'Molhe o piso antes da aplicação e dilua conforme o nível de sujeira (1:2 a 1:5).',
            'Espalhe uniformemente, aguarde 3 a 5 minutos e faça a ação mecânica com escovão.',
            'Enxágue com bastante água até remover todo o produto.'
        ],
        cuidados: 'Mantenha fora do alcance de crianças e animais. Use EPIs (luvas, botas e óculos de proteção). Evite contato com pedras calcárias, mármores, metais e vidros.',
        especificacoes: {
            'Conteúdo': '5 Litros',
            'Tipo de fórmula': 'Ácida concentrada',
            'Indicação': 'Empresas, condomínios e grandes áreas',
            'Diluição': '1:2 até 1:5'
        }
    },
    {
        id: 'removedor-pos-obra-2l',
        secao: 'secao-acidos',
        categoria: 'Ácidos para limpeza',
        nome: 'Removedor Pós-Obra 2 L',
        marca: 'R&C Pro',
        volume: '2 Litros',
        rendimento: 'Rende até 20 litros diluído',
        fragrancia: 'Suave',
        badge: 'Lançamento',
        destaque: false,
        precoNumero: 28.90,
        preco: 'R$ 28,90',
        imagem: 'removedor_pos_obra_2l.svg',
        alt: 'Frasco de 2 litros do Removedor Pós-Obra R&C Pro',
        descricao: 'Desincrustante ácido especial para restos de cimento, argamassa, rejunte e gesso após reformas.',
        descricaoCompleta: 'Formulado especificamente para limpeza final de obras e reformas. Dissolve com facilidade respingos de argamassa, excesso de rejunte cimentício, eflorescências e manchas de obra sem exigir esforço físico excessivo.',
        indicacoes: [
            'Limpeza pós-obra em cerâmicas e pisos rústicos',
            'Remoção de respingos de cimento, gesso e cal',
            'Limpeza de excesso de rejunte em paredes e pisos',
            'Desincrustação de áreas recém-construídas'
        ],
        modoDeUso: [
            'Remova resíduos sólidos soltos com espátula plástica e vassoura.',
            'Dilua 1 parte do produto em 5 a 10 partes de água, conforme a espessura do cimento.',
            'Aplique sobre o piso umedecido e aguarde 5 minutos.',
            'Esfregue com fibra abrasiva média ou escova e enxágue completamente.'
        ],
        cuidados: 'Use luvas e óculos de proteção. Não deixe o produto secar sobre a superfície. Não usar em superfícies metálicas, mármore ou porcelanato polido sem teste prévio.',
        especificacoes: {
            'Conteúdo': '2 Litros',
            'Tipo de fórmula': 'Desincrustante pós-obra',
            'Indicação': 'Reformas e construção civil',
            'Diluição': 'Até 1:10'
        }
    },
    {
        id: 'limpa-pedras-1l',
        secao: 'secao-limpa-pedras',
        categoria: 'Limpa pedras',
        nome: 'Limpa Pedras Super Storm 1 L',
        marca: 'Super Storm',
        volume: '1 Litro',
        rendimento: 'Rende até 10 litros',
        fragrancia: 'Bamboo',
        badge: 'Livre de ácidos',
        destaque: true,
        precoNumero: 24.90,
        preco: 'R$ 24,90',
        imagem: 'limpa_pedras.png',
        alt: 'Frasco do Limpa Pedras Super Storm 1 litro',
        descricao: 'Concentrado, livre de ácidos e biodegradável. Rende até 10 litros. Fragrância Bamboo.',
        descricaoCompleta: 'O Limpa Pedras Super Storm 1 L limpa profundamente pedras naturais, calçadas e bordas de piscina sem corroer ou queimar a superfície. Fórmula biodegradável, livre de ácidos agressivos e com agradável fragrância Bamboo.',
        indicacoes: [
            'Pedra São Tomé, Miracema, Goiânia e ardósia',
            'Bordas de piscina e decks de pedra',
            'Calçadas residenciais e garagens',
            'Remoção de limo, mofo e fuligem urbana'
        ],
        modoDeUso: [
            'Dilua 100 ml de Super Storm para cada 1 litro de água (rendimento até 10 L).',
            'Aplique sobre a pedra seca ou levemente úmida.',
            'Aguarde de 5 a 10 minutos para ação desincrustante.',
            'Esfregue com vassoura de piaçava ou lavadora de alta pressão e enxágue.'
        ],
        cuidados: 'Embora seja livre de ácidos corrosivos, recomenda-se uso de luvas durante a manipulação. Armazene em local fresco e ao abrigo do sol.',
        especificacoes: {
            'Conteúdo': '1 Litro',
            'Tipo de fórmula': 'Biodegradável sem ácido',
            'Fragrância': 'Bamboo',
            'Rendimento': 'Até 10 litros diluídos'
        }
    },
    {
        id: 'limpa-pedras-5l',
        secao: 'secao-limpa-pedras',
        categoria: 'Limpa pedras',
        nome: 'Limpa Pedras Concentrado 5 L',
        marca: 'Super Storm',
        volume: '5 Litros',
        rendimento: 'Rende até 50 litros',
        fragrancia: 'Bamboo',
        badge: 'Alto rendimento',
        destaque: false,
        precoNumero: 94.90,
        preco: 'R$ 94,90',
        imagem: 'limpa_pedras_5l.jpg',
        alt: 'Galão de 5 litros do Limpa Pedras Concentrado Super Storm',
        descricao: 'Galão profissional livre de ácidos e biodegradável. Rende até 50 litros de solução pronta.',
        descricaoCompleta: 'Desenvolvido para clubes, chácaras, condomínios e prestadores de serviço que cuidam de grandes áreas em pedra natural. Mantém a textura e a cor original da pedra sem gerar vapores tóxicos.',
        indicacoes: [
            'Áreas de lazer, clubes e bordas de piscina',
            'Muros de pedra natural e fachadas rústicas',
            'Estacionamentos e rampas de acesso em paralelepípedo',
            'Limpeza sustentável com fórmula biodegradável'
        ],
        modoDeUso: [
            'Dilua na proporção de 1:10 para manutenção ou 1:5 para sujeira pesada.',
            'Espalhe com regador ou pulverizador costal.',
            'Deixe agir por 10 minutos e esfregue.',
            'Enxágue com mangueira ou lavadora de pressão.'
        ],
        cuidados: 'Evite contato com os olhos. Em caso de contato, lave com água em abundância. Manter a embalagem bem fechada.',
        especificacoes: {
            'Conteúdo': '5 Litros',
            'Tipo de fórmula': 'Biodegradável sem ácido',
            'Fragrância': 'Bamboo',
            'Rendimento': 'Até 50 litros diluídos'
        }
    },
    {
        id: 'desengordurante-1l',
        secao: 'secao-desengordurantes',
        categoria: 'Desengordurantes',
        nome: 'Desengordurante Alcalino 1 L',
        marca: 'R&C Pro',
        volume: '1 Litro',
        rendimento: 'Diluição de até 1:10',
        fragrancia: 'Cítrica suave',
        badge: 'Ação rápida',
        destaque: true,
        precoNumero: 22.50,
        preco: 'R$ 22,50',
        imagem: 'desengordurante_1l.svg',
        alt: 'Frasco de 1 litro do Desengordurante Alcalino R&C Pro',
        descricao: 'Remove gordura carbonizada, óleo e graxa de fogões, coifas, grelhas e pisos de cozinha.',
        descricaoCompleta: 'Poderoso desengordurante alcalino que saponifica gorduras animais, vegetais e minerais em segundos. Reduz drasticamente o esforço na limpeza diária ou pesada da cozinha residencial e comercial.',
        indicacoes: [
            'Coifas, exaustores e filtros de aço inox',
            'Chapas, grelhas, fogões e fornos',
            'Pisos engordurados de cozinhas e churrasqueiras',
            'Peças mecânicas, ferramentas e bicicletas'
        ],
        modoDeUso: [
            'Para gordura pesada ou carbonizada, use puro ou diluído 1:2.',
            'Para limpeza leve de bancadas e pisos, dilua até 1:10.',
            'Aplique, aguarde 2 a 4 minutos e passe esponja ou pano úmido.',
            'Enxágue com água limpa após a remoção da gordura.'
        ],
        cuidados: 'Use luvas ao manusear. Não aplicar em alumínio sem diluição alta ou em superfícies envernizadas/pintadas delicadas.',
        especificacoes: {
            'Conteúdo': '1 Litro',
            'Tipo de fórmula': 'Alcalina desengordurante',
            'Fragrância': 'Cítrica',
            'Diluição': 'Puro até 1:10'
        }
    },
    {
        id: 'desengordurante-5l',
        secao: 'secao-desengordurantes',
        categoria: 'Desengordurantes',
        nome: 'Desengordurante Industrial 5 L',
        marca: 'R&C Pro',
        volume: '5 Litros',
        rendimento: 'Rende até 100 litros (diluição 1:20)',
        fragrancia: 'Neutra',
        badge: 'Uso profissional',
        destaque: false,
        precoNumero: 79.90,
        preco: 'R$ 79,90',
        imagem: 'desengordurante_5l.svg',
        alt: 'Galão de 5 litros do Desengordurante Industrial R&C Pro',
        descricao: 'Alta concentração para cozinhas industriais, restaurantes, oficinas mecânicas e pisos com graxa.',
        descricaoCompleta: 'Desengordurante industrial de alta performance com tensoativos biodegradáveis e agentes alcalinos balanceados. Garante máxima economia por litro diluído em operações comerciais e industriais.',
        indicacoes: [
            'Restaurantes, lanchonetes, açougues e padarias',
            'Oficinas mecânicas, pisos epóxi e garagens',
            'Lavagem de motores, chassis e maquinários',
            'Limpeza de pisos com acúmulo de óleo'
        ],
        modoDeUso: [
            'Dilua de 1:5 (graxa pesada) até 1:20 (limpeza de manutenção).',
            'Aplique com pulverizador, mop ou lavadora automática de pisos.',
            'Deixe agir por 5 minutos sem secar.',
            'Esfregue e enxágue com água.'
        ],
        cuidados: 'Utilize luvas e óculos de proteção. Não misturar com produtos ácidos ou à base de cloro.',
        especificacoes: {
            'Conteúdo': '5 Litros',
            'Tipo de fórmula': 'Alcalina industrial',
            'Fragrância': 'Neutra',
            'Diluição': '1:5 até 1:20'
        }
    },
    {
        id: 'cloro-ativo-5l',
        secao: 'secao-desinfetantes',
        categoria: 'Desinfetantes e Cloro',
        nome: 'Cloro Ativo Concentrado 5 L',
        marca: 'R&C Clean',
        volume: '5 Litros',
        rendimento: 'Alto poder alvejante e bactericida',
        fragrancia: 'Cloro ativo',
        badge: 'Bactericida',
        destaque: false,
        precoNumero: 34.90,
        preco: 'R$ 34,90',
        imagem: 'cloro_ativo_5l.svg',
        alt: 'Galão de 5 litros do Cloro Ativo Concentrado',
        descricao: 'Alvejante e desinfetante clorado concentrado para quintais, banheiros, ralos e lavanderia.',
        descricaoCompleta: 'Solução clorada estabilizada com alto teor de cloro ativo. Elimina fungos, mofo, bactérias e odores indesejados, além de devolver o branco em pisos frios e roupas brancas resistentes.',
        indicacoes: [
            'Desinfecção de banheiros, vasos sanitários e ralos',
            'Remoção de mofo e bolor em paredes e quintais',
            'Alvejamento de tecidos brancos de algodão',
            'Higienização de canis e lixeiras'
        ],
        modoDeUso: [
            'Para desinfecção geral: dilua 100 ml para cada 5 litros de água.',
            'Para remoção de mofo e sujeira pesada: dilua 1:4 e deixe agir por 10 minutos.',
            'Para lavagem de roupas brancas: adicione 150 ml na máquina cheia de água.',
            'Enxágue bem após a aplicação.'
        ],
        cuidados: 'NUNCA misture com ácidos, vinagre ou amônia (libera gases tóxicos). Pode manchar tecidos coloridos. Conservar ao abrigo da luz.',
        especificacoes: {
            'Conteúdo': '5 Litros',
            'Tipo de fórmula': 'Hipoclorito estabilizado',
            'Ação': 'Alvejante e bactericida',
            'Uso': 'Casa e empresa'
        }
    },
    {
        id: 'desinfetante-lavanda-2l',
        secao: 'secao-desinfetantes',
        categoria: 'Desinfetantes e Cloro',
        nome: 'Desinfetante Lavanda 2 L',
        marca: 'R&C Clean',
        volume: '2 Litros',
        rendimento: 'Perfume prolongado por até 24h',
        fragrancia: 'Lavanda fresca',
        badge: 'Perfume 24h',
        destaque: true,
        precoNumero: 18.90,
        preco: 'R$ 18,90',
        imagem: 'desinfetante_lavanda_2l.svg',
        alt: 'Frasco de 2 litros do Desinfetante Lavanda',
        descricao: 'Elimina 99,9% dos germes e bactérias com fragrância intensa e duradoura de lavanda.',
        descricaoCompleta: 'Combina ação bactericida eficaz à base de quaternário de amônio com óleos essenciais de lavanda. Deixa ambientes residenciais, escritórios e clínicas higienizados e perfumados o dia todo.',
        indicacoes: [
            'Pisos frios, porcelanatos e laminados (diluído)',
            'Banheiros, pias, ralos e latas de lixo',
            'Quartos, salas, recepções e escritórios',
            'Ambientes internos que exigem perfume agradável'
        ],
        modoDeUso: [
            'Para desinfecção completa: aplique o produto puro em vasos sanitários e ralos, deixando agir por 10 minutos.',
            'Para limpeza e perfumação de pisos: dilua 2 tampas (60 ml) em 2 litros de água e passe com pano ou mop.',
            'Não é necessário enxaguar.'
        ],
        cuidados: 'Evitar contato com olhos e pele. Manter na embalagem original longe de alimentos.',
        especificacoes: {
            'Conteúdo': '2 Litros',
            'Princípio ativo': 'Quaternário de amônio',
            'Fragrância': 'Lavanda',
            'Ação': 'Elimina 99,9% dos germes'
        }
    },
    {
        id: 'desinfetante-pinho-5l',
        secao: 'secao-desinfetantes',
        categoria: 'Desinfetantes e Cloro',
        nome: 'Desinfetante Pinho Gel 5 L',
        marca: 'R&C Clean',
        volume: '5 Litros',
        rendimento: 'Rende até 150 litros na limpeza diária',
        fragrancia: 'Pinho natural',
        badge: 'Super concentrado',
        destaque: false,
        precoNumero: 42.90,
        preco: 'R$ 42,90',
        imagem: 'desinfetante_pinho_5l.svg',
        alt: 'Galão de 5 litros do Desinfetante Pinho Gel',
        descricao: 'Gel concentrado com óleo de pinho natural. Alto poder desengordurante e neutralizador de odores.',
        descricaoCompleta: 'O Pinho Gel 5 L oferece rendimento excepcional e aroma clássico de pinho. Além de perfumar e desinfetar, sua consistência em gel ajuda a remover sujeiras oleosas de pisos, canis e áreas de serviço.',
        indicacoes: [
            'Limpeza e desodorização de canis e áreas pet',
            'Condomínios, corredores e escadarias',
            'Banheiros públicos e áreas comerciais',
            'Neutralização de odores fortes em ralos'
        ],
        modoDeUso: [
            'Dilua 1 parte de Pinho Gel em até 30 partes de água para limpeza diária de pisos.',
            'Para sujeiras mais pesadas ou desodorização intensa, utilize diluição de 1:10.',
            'Espalhe com pano úmido ou vassoura e enxágue se necessário.'
        ],
        cuidados: 'Aguarde o piso secar antes de liberar a circulação de animais domésticos. Mantenha longe de crianças.',
        especificacoes: {
            'Conteúdo': '5 Litros',
            'Textura': 'Gel concentrado',
            'Fragrância': 'Pinho natural',
            'Diluição': 'Até 1:30'
        }
    },
    {
        id: 'detergente-neutro-5l',
        secao: 'secao-multiuso',
        categoria: 'Detergentes e Acabamento',
        nome: 'Detergente Neutro Concentrado 5 L',
        marca: 'R&C Clean',
        volume: '5 Litros',
        rendimento: 'Rende até 50 litros',
        fragrancia: 'Neutro (sem cheiro)',
        badge: 'pH Neutro',
        destaque: false,
        precoNumero: 39.90,
        preco: 'R$ 39,90',
        imagem: 'detergente_neutro_5l.svg',
        alt: 'Galão de 5 litros do Detergente Neutro Concentrado',
        descricao: 'Limpeza segura com pH balanceado para porcelanatos polidos, louças, vidros e superfícies delicadas.',
        descricaoCompleta: 'Detergente com pH neutro ideal para pisos nobres que não podem receber ácidos ou produtos alcalinos fortes. Produz espuma controlada, enxágue fácil e não deixa resíduos opacos.',
        indicacoes: [
            'Porcelanato polido, mármore, granito e madeira selada',
            'Lavagem de louças, talheres e utensílios',
            'Limpeza diária de escritórios, lojas e clínicas',
            'Lavagem automotiva segura para pintura'
        ],
        modoDeUso: [
            'Para pisos: dilua 50 ml em 5 litros de água e aplique com mop ou pano limpo.',
            'Para louças e superfícies: aplique diretamente na esponja umedecida ou dilua 1:10.',
            'Enxágue com água limpa para brilho imediato.'
        ],
        cuidados: 'Produto biodegradável de baixo risco. Em caso de contato com os olhos, lavar com água corrente.',
        especificacoes: {
            'Conteúdo': '5 Litros',
            'pH': 'Neutro (6,5 a 7,5)',
            'Indicação': 'Pisos delicados e uso geral',
            'Rendimento': 'Até 50 litros'
        }
    },
    {
        id: 'cera-autobrilho-1l',
        secao: 'secao-multiuso',
        categoria: 'Detergentes e Acabamento',
        nome: 'Cera Líquida Autobrilho 1 L',
        marca: 'R&C Pro',
        volume: '1 Litro',
        rendimento: 'Cobre até 45 m² por demão',
        fragrancia: 'Floral suave',
        badge: 'Sem enceradeira',
        destaque: false,
        precoNumero: 26.90,
        preco: 'R$ 26,90',
        imagem: 'cera_autobrilho_1l.jpg',
        alt: 'Frasco de 1 litro da Cera Líquida Autobrilho',
        descricao: 'Brilho espelhado instantâneo e película protetora antiderrapante para pisos frios e cerâmicos.',
        descricaoCompleta: 'Emulsão acrílica autobrilho que renova o aspecto de pisos desgastados, protegendo contra riscos superficiais e facilitando as limpezas seguintes. Secagem rápida sem necessidade de polimento mecânico.',
        indicacoes: [
            'Pisos cerâmicos, ardósia, granitina e paviflex',
            'Salas comerciais, recepções e residências',
            'Renovação de brilho em pisos opacos',
            'Proteção contra marcas de tráfego intenso'
        ],
        modoDeUso: [
            'Certifique-se de que o piso esteja completamente limpo, seco e livre de cera antiga.',
            'Aplique a cera pura em camadas finas e uniformes usando um aplicador de espuma ou pano macio.',
            'Aguarde 30 minutos para secagem total antes de aplicar a segunda demão, se desejar brilho mais intenso.'
        ],
        cuidados: 'Não aplique em pisos com água ou resíduos de sabão. Não usar em porcelanato polido de baixa absorção.',
        especificacoes: {
            'Conteúdo': '1 Litro',
            'Acabamento': 'Brilho intenso instantâneo',
            'Secagem': '30 minutos',
            'Cobertura': 'Até 45 m² por demão'
        }
    }
];

const categoriasCatalogo = [
    { id: 'secao-acidos', nome: 'Ácidos para limpeza', icone: 'bi-droplet-half', resumo: 'Desencardimento e pós-obra' },
    { id: 'secao-limpa-pedras', nome: 'Limpa pedras', icone: 'bi-gem', resumo: 'Pedras naturais e piscinas' },
    { id: 'secao-desengordurantes', nome: 'Desengordurantes', icone: 'bi-fire', resumo: 'Cozinhas, graxa e oficinas' },
    { id: 'secao-desinfetantes', nome: 'Desinfetantes e Cloro', icone: 'bi-shield-check', resumo: 'Ação bactericida e perfume' },
    { id: 'secao-multiuso', nome: 'Detergentes e Acabamento', icone: 'bi-stars', resumo: 'pH neutro e brilho duradouro' }
];

function buscarProdutoPorId(id) {
    return produtos.find((item) => item.id === id) || produtos[0];
}

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
