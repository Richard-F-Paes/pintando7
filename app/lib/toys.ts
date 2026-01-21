export interface Toy {
    id: string;
    slug: string;
    title: string;
    description: string;
    price: number;
    image: string;
    rating: number;
    dimensions: string;
    capacity?: string;
    features: string[];
}

export const toys: Toy[] = [
    {
        id: "1",
        slug: "castelo-encantado",
        title: "Castelo Encantado",
        description: "O clássico que não pode faltar! Um castelo colorido com pula-pula, escorregador lateral e área de obstáculos interna. Perfeito para crianças de todas as idades gastarem muita energia com segurança.",
        price: 350.00,
        image: "/images/toy-castle.png",
        rating: 5,
        dimensions: "4,0m x 4,0m",
        capacity: "Até 5 crianças",
        features: ["Pula-pula", "Escorregador", "Obstáculos", "Proteção lateral"],
    },
    {
        id: "2",
        slug: "super-toboga",
        title: "Super Tobogã",
        description: "Emoção nas alturas! Tobogã gigante para quem gosta de adrenalina. Ideal para festas maiores e crianças que buscam mais aventura. Possui escada de escalada segura e descida rápida.",
        price: 450.00,
        image: "/images/toy-slide.png",
        rating: 5,
        dimensions: "6,0m x 4,0m x 4,5m (A)",
        capacity: "Fila rotativa",
        features: ["Queda alta", "Escalada", "Muro de proteção", "Tapete de aterrissagem"],
    },
    {
        id: "3",
        slug: "guerra-de-cotonete",
        title: "Guerra de Cotonete",
        description: "Desafie seus amigos nesta arena inflável divertida! Tente derrubar o oponente usando os cotonetes gigantes espumados. Risadas garantidas para crianças e adolescentes.",
        price: 300.00,
        image: "/images/toy-castle.png", // Placeholder
        rating: 4,
        dimensions: "5,0m x 5,0m",
        capacity: "2 jogadores por vez",
        features: ["Interativo", "Competitvo", "Seguro", "Base inflável"],
    },
    {
        id: "4",
        slug: "futebol-sabao",
        title: "Futebol de Sabão",
        description: "A atividade mais divertida para o verão! Campo inflável molhado com sabão, onde o difícil é ficar em pé. Requer ponto de água e energia próximo.",
        price: 550.00,
        image: "/images/toy-slide.png", // Placeholder
        rating: 5,
        dimensions: "10,0m x 5,0m",
        capacity: "Até 8 jogadores",
        features: ["Água e Sabão", "Piso Antiderrapante", "Bordas Altas", "Refrescante"],
    },
    {
        id: "5",
        slug: "cama-elastica",
        title: "Cama Elástica",
        description: "Diversão clássica que nunca sai de moda. Estrutura reforçada, molas protegidas e rede de segurança em toda a volta.",
        price: 250.00,
        image: "/images/toy-castle.png", // Placeholder
        rating: 5,
        dimensions: "3,0m diâmetro",
        capacity: "Até 3 crianças",
        features: ["Rede de segurança", "Protetor de molas", "Estrutura Aço", "Entrada com zíper"],
    },
    {
        id: "6",
        slug: "tombo-legal",
        title: "Tombo Legal",
        description: "Acerte o alvo e derrube o amigo na piscina de bolinhas! Um brinquedo super interativo que faz sucesso em qualquer evento.",
        price: 400.00,
        image: "/images/toy-slide.png", // Placeholder
        rating: 4,
        dimensions: "2,0m x 2,0m",
        capacity: "1 no assento, 1 jogando",
        features: ["Mecânico/Manual", "Piscina de Bolinhas", "Divertido", "Compacto"],
    },
];
