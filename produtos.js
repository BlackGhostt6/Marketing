/*
  EDITE OS PRODUTOS AQUI.
  Para adicionar várias fotos, coloque os arquivos dentro da pasta assets e use:
  imagens: ["assets/frente.jpg", "assets/costas.jpg"]
  A primeira foto será usada como imagem principal. A propriedade imagem continua
  funcionando para produtos com apenas uma foto.
*/
const produtos = [
  {
    id: 1,
    nome: "Mariposa",
    colecao: "Conto de Fadas",
    preco: 369.90,
    tamanhos: ["PP", "P", "M", "G", "GG"],
    imagem: "assets/margot.jpg",
    descricao: "Inspirado no encanto das asas e na delicadeza dos contos, este vestido traz um ar sonhador para ocasiões especiais.",
    selo: "Romântico"
  },
  {
    id: 2,
    nome: "Uma aventura congelante",
    colecao: "Felizes para sempre",
    preco: 849.90,
    tamanhos: ["Tamanho único"],
    imagem: "assets/frozen.jpeg",
    descricao: "Conjunto de joias com colar, pulseira e par de brincos, inspirado no brilho sereno das paisagens de inverno.",
    selo: "Brilho de inverno"
  },
  {
    id: 3,
    nome: "Palácio da Tiana",
    colecao: "Felizes para sempre",
    preco: 1090.90,
    tamanhos: ["Tamanho único"],
    imagem: "assets/tiana.jpeg",
    descricao: "Conjunto de joias com colar, pulseira e par de brincos, com um toque de elegância inspirado em jardins e noites de festa.",
    selo: "Elegância tropical"
  },
  {
    id: 4,
    nome: "Wonderland",
    colecao: "Felizes para sempre",
    preco: 890.90,
    tamanhos: ["Tamanho único"],
    imagem: "assets/alice.jpeg",
    descricao: "Conjunto de joias com colar, pulseira e par de brincos, inspirado no universo curioso e cheio de personalidade de Wonderland.",
    selo: "Toque lúdico"
  },
    {
    id: 5,
    nome: "Rosa eterna",
    colecao: "Felizes para sempre",
    preco: 1290.90,
    tamanhos: ["Tamanho único"],
    imagem: "assets/bela.jpeg",
    descricao: "Conjunto de joias com colar, pulseira e par de brincos. Romântico sem excessos, inspirado em uma rosa que parece guardar uma história.",
    selo: "Clássico"
  },
  {
    id: 6,
    nome: "Asas de cristal",
    colecao: "Felizes para sempre",
    preco: 1190.90,
    tamanhos: ["Tamanho único"],
    imagem: "assets/barbie.jpeg",
    descricao: "Conjunto de joias com colar, pulseira e par de brincos, inspirado na magia das asas e no brilho delicado dos contos.",
    selo: "Brilho delicado"
  },
  {
    id: 7,
    nome: "Conjunto A princesa",
    colecao: "Encantos da Noite",
    preco: 219.90,
    tamanhos: ["PP", "P", "M", "G", "GG"],
    imagens: ["assets/pijama-barbie-princesa.png",],
    descricao: "Para transformar a hora de descansar em um pequeno ritual de realeza, com charme de conto de fadas.",
    selo: "Noite de princesa"
  },
  {
    id: 8,
    nome: "O segredo das fadas",
    colecao: "Conto de Fadas",
    preco: 399.90,
    tamanhos: ["PP", "P", "M", "G", "GG"],
    imagem: "assets/margot2.png",
    descricao: "Delicado e cheio de fantasia, inspirado no mundo das fadas para ocasiões em que você quer se sentir encantada.",
    selo: "Fada moderna"
  },
  {
    id: 9 ,
    nome: "Você quer brincar na neve?",
    colecao: "Conto de Fadas",
    preco: 429.90,
    tamanhos: ["PP", "P", "M", "G", "GG"],
    imagem: "assets/frozen.png",
    descricao: "Com clima de inverno e encanto, este vestido faz qualquer ocasião parecer saída de um conto gelado.",
    selo: "Inverno encantado"
  },
  {
    id: 10,
    nome: "Baile Real",
    colecao: "Conto de Fadas",
    preco: 469.90,
    tamanhos: ["PP", "P", "M", "G", "GG"],
    imagem: "assets/bela.png",
    descricao: "Inspirado na magia de um grande baile, para momentos em que um toque de romantismo faz toda a diferença.",
    selo: "Baile especial"
  },
  {
    id: 11,
    nome: "Jaguadarte",
    colecao: "Conto de Fadas",
    preco: 489.90,
    tamanhos: ["PP", "P", "M", "G", "GG"],
    imagens: ["assets/alice.png"],
    descricao: "Para quem gosta de fantasia com personalidade: um vestido inspirado no universo excêntrico e misterioso de Wonderland.",
    selo: "Peça de destaque"
  },
  {
    id: 12,
    nome: "Conjunto A Plebeia",
    colecao: "Encantos da Noite",
    preco: 199.90,
    tamanhos: ["PP", "P", "M", "G", "GG"],
    imagens: ["assets/pijama-barbie-plebeia.png",],
    descricao: "Um convite a desacelerar com um toque de romance e simplicidade, para noites tranquilas que também merecem encanto.",
    selo: "Romance leve"
  }
  ,
  {
    id: 13,
    nome: "Lobo",
    colecao: "Encantos da Noite",
    preco: 229.90,
    tamanhos: ["PP", "P", "M", "G", "GG"],
    imagens: ["assets/wolf.png",],
    descricao: "Inspirado na atitude confiante e no estilo ousado de Clawdeen Wolf, para deixar a hora de relaxar mais divertida.",
    selo: "Atitude Clawdeen"
  },
  {
    id: 14,
    nome: "Brilho do Crepúsculo",
    colecao: "Encantos da Noite",
    preco: 249.90,
    tamanhos: ["PP", "P", "M", "G", "GG"],
    imagens: ["assets/twilight.png",],
    descricao: "Inspirado na curiosidade, na magia e no brilho de Twilight Sparkle, para noites cheias de imaginação.",
    selo: "Magia Twilight"
  }
];
