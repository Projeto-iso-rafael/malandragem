// Conteúdo editorial: atualize aqui sem alterar os componentes.
// Para adicionar vídeos/arquivos, coloque-os em public/assets e informe o caminho abaixo.
// Imagens ilustrativas não são registros oficiais. Substitua pelos materiais da produtora.
export const brand = {
  name: 'Malandragem Produções',
  instagram: 'https://instagram.com/malandragemprod/',
  handle: '@malandragemprod',
  city: 'São Paulo, SP',
  founded: '2022',
  logo: './assets/logo-oficial.webp',
  showreel: '', // ex.: '/assets/showreel.mp4'
  whatsapp: '000000000', // substituir por número internacional com DDI e DDD (apenas dígitos)
  contactEmail: '', // e-mail oficial (preenche o destinatário ao abrir o app)
  socials: [
    {name: 'Instagram', handle: '@malandragemprod', url: 'https://instagram.com/malandragemprod/'},
    // Adicione novas redes: {name: 'YouTube', handle: '@...', url: 'https://...'}
  ],
};
export const filters = ['Todos','Ficção','Documentários','Programas & Labs','Comerciais'];
export const projects = [
  { id:'luana', title:'LUANA', category:'Ficção', type:'Curta-metragem', image:'./assets/luana.webp', imageCredit:'', video:'', label:'Seleção oficial · USCS', description:'LUANA integra a seleção oficial do Festival Universitário do Audiovisual da Universidade São Caetano do Sul. Exibição em 26/10 e cerimônia em 29/10.', call:'Uma produção independente da Malandragem Produções, selecionada para o Festival Universitário do Audiovisual (USCS).', synopsis:'Sinopse oficial a ser disponibilizada.', date:'26/10 • Exibição | 29/10 • Cerimônia',
    cast:['Carolina Mota','Kathleen Boaventura','Diogo Andrade','Andarilho Cha','André Machado','Gustavo Gama'],
    credits:[
      {title:'Direção & roteiro',items:[['Direção e roteiro','Lincoln Figueiredo'],['Pesquisa','Amanda Santos'],['Assistência de direção','Giovanna Fangen'],['Continuidade','Marcela Kieling'],['Coreógrafo e preparação de elenco','Guilherme Nascimento']]},
      {title:'Produção',items:[['Direção de produção e locação','Caio Muniz Barboza'],['Platô','Gabriel Lobo'],['Assistência de produção','Rafael Vieira'],['Motorista','Eduardo Muniz Barboza'],['Produção executiva','Lincoln Figueiredo, Caio Muniz Barboza e Ygor L. P. Silva']]},
      {title:'Fotografia & som',items:[['Direção de fotografia e colorização','Ygor L. P. Silva'],['1º AC','Giovanna Lis'],['2º AC','Luiz Rezende'],['Som direto, edição e mixagem','Gabriel Guedes'],['Assistência de som','Amanda Santos'],['Trilha sonora original','Caio Muniz Barboza, Gabriel Guedes e Zula']]},
      {title:'Arte & caracterização',items:[['Direção de arte, créditos e capa','Carol Vieira'],['Objetos','Nathália Paulino Pace, Carol Vieira e Luana Ribeiro Oliveira'],['Apoio figurino','Aline Basílio Souza'],['Assistência de arte','Olivia Sobral Focking'],['Contra-regra','Bruno Machado'],['Caracterização','Carol Vieira e Luana Ribeiro Oliveira'],['Cabelo','Yngrid Karolina Pereira'],['Tatuagens','Luciana Lemes']]},
      {title:'Efeitos, pós & ilustração',items:[['Direção de efeitos especiais e armeiro','Cientista'],['Assistência de efeitos especiais','Sra. Cientista e Carol Vieira'],['Montagem, VFX e logger','Amanda Santos'],['Ilustrações','Thiago Rezende / Will Rez']]}
    ]
  },
  {id:'amplifica',title:'Amplifica Cine',image:'./assets/amplifica-oficial.webp', imageAlt:'Duas pessoas segurando o cheque do Amplifica Cine para a Malandragem Produções', imageCaption:'Amplifica Cine — novembro de 2026',category:'Programas & Labs',type:'Programa de aceleração',label:'5ª edição',description:'Selecionada entre 25 empresas, de quase 130 inscrições, para um programa de aceleração de seis meses.',awardId:'amplifica'},
  {id:'sal-grosso',title:'LAB Sal Grosso',image:'./assets/fbcu-equipe.webp', imageAlt:'Participantes reunidos no palco do 23º Festival Brasileiro de Cinema Universitário', imageCaption:'23º Festival Brasileiro de Cinema Universitário — Niterói, novembro de 2026',category:'Programas & Labs',type:'Laboratório audiovisual',label:'23ª edição · FBCU',description:'Participação no laboratório do Festival Brasileiro de Cinema Universitário (UFF), em Niterói.',awardId:'sal-grosso'},
];
export const recognitions = [
  {id:'amplifica',type:'Aceleração',title:'Amplifica Cine',sub:'5ª edição',headline:'25 empresas selecionadas',detail:'Selecionada entre as 25 empresas, de quase 130 inscrições, para seis meses de aceleração. Programa de AdeSamapa, Spcine, Instituto BR Cultural e Prefeitura de São Paulo.',meta:'25 / ~130 inscrições'},
  {id:'sal-grosso',type:'Laboratório',title:'LAB Sal Grosso',sub:'23ª edição · FBCU',headline:'Festival Brasileiro de Cinema Universitário',detail:'Participação no LAB Sal Grosso, da 23ª edição do Festival Brasileiro de Cinema Universitário (UFF), em Niterói.',meta:'Niterói, RJ'},
  {id:'uscs',type:'Seleção oficial',title:'Festival Universitário do Audiovisual',sub:'USCS',headline:'LUANA — seleção oficial',detail:'Universidade São Caetano do Sul. Exibição de LUANA em 26/10 e cerimônia em 29/10.',meta:'26/10 · 29/10'}
];
// As funções abaixo são os créditos de LUANA, e não cargos institucionais confirmados.
export const team = [
  {name:'Lincoln Figueiredo',role:'Direção & roteiro',photo:''},
  {name:'Caio Muniz Barboza',role:'Direção de produção',photo:''},
  {name:'Ygor L. P. Silva',role:'Direção de fotografia',photo:''},
  {name:'Amanda Santos',role:'Pesquisa & montagem',photo:''},
  {name:'Carol Vieira',role:'Direção de arte',photo:''},
  {name:'Gabriel Guedes',role:'Som & mixagem',photo:''},
];
export const heroFrames = [
  {src:'./assets/fbcu-cerimonia.webp', caption:'FBCU • NITERÓI • 2026', position:'center 61%'},
  {src:'./assets/fbcu-equipe.webp', caption:'23º FESTIVAL BRASILEIRO DE CINEMA UNIVERSITÁRIO', position:'center 72%'},
];
export const eventPhotos = [
  {src:'./assets/amplifica-oficial.webp', alt:'Duas pessoas com o cheque do Amplifica Cine da Malandragem Produções', caption:'Amplifica Cine · São Paulo, novembro de 2026'},
  {src:'./assets/fbcu-equipe.webp', alt:'Participantes do festival com certificados sobre o palco', caption:'23º Festival Brasileiro de Cinema Universitário · Niterói, novembro de 2026'},
  {src:'./assets/fbcu-cerimonia.webp', alt:'Momento da cerimônia no palco do festival', caption:'Cerimônia do FBCU · Niterói, novembro de 2026'},
];
