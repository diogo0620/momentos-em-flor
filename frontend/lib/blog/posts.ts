export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  image: string;
  paragraphs: string[];
  gallery?: string[];
  video?: string;
  kind?: string;
  author?: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "patricia-criadora-momentos-em-flor",
    title: "Patrícia, a pessoa por detrás da Momentos em Flor",
    excerpt: "Uma marca feita de sensibilidade, cuidado e da vontade de transformar flores em gestos com significado.",
    category: "A nossa história",
    readingTime: "3 min",
    image: process.env.NEXT_PUBLIC_BLOG_PATRICIA_IMAGE || "/hero.png",
    paragraphs: [
      "A Momentos em Flor traduz a concretização de um sonho antigo. O gosto pela vida, pela natureza e pelas flores constitui em mim uma mescla de sentimentos: calma, paz, alegria, tranquilidade de espírito, em suma uma vontade de viver, que invade o meu coração e faz despertar um sentimento único sempre que estou junto das flores ou a trabalhar com elas.",
      "Esta paixão aliada à criatividade, ao gosto de comunicar e interagir com as pessoas (ou não fosse eu Geminiana 🙂) foram sem dúvida o pilar e o arranque deste projecto. Um percurso iniciado há 9 anos atrás que consistiu na aprendizagem da arte floral com diversas especializações, de organização de eventos, decoração de montras, reciclagem e logística. Com prática no ramo noutras floristas durante esses anos, decidi por fim abrir a Momentos em Flor no dia 3 de Novembro de 2017.",
    ],
    author: "Patrícia",
    video: process.env.NEXT_PUBLIC_BLOG_PATRICIA_VIDEO,
    gallery: [process.env.NEXT_PUBLIC_BLOG_PATRICIA_IMAGE_2, process.env.NEXT_PUBLIC_BLOG_PATRICIA_IMAGE_3].filter((v): v is string => Boolean(v)),
  },
  {
    slug: "a-nossa-loja",
    title: "A nossa casa: onde os momentos ganham forma",
    excerpt: "Conhece o espaço da Momentos em Flor e encontra o caminho até nós.",
    kind: "store",
    video: process.env.NEXT_PUBLIC_HOME_STORE_VIDEO,
    gallery: [process.env.NEXT_PUBLIC_BLOG_STORE_IMAGE_2, process.env.NEXT_PUBLIC_BLOG_STORE_IMAGE_3].filter((v): v is string => Boolean(v)),
    category: "A nossa loja",
    readingTime: "4 min",
    image: process.env.NEXT_PUBLIC_HOME_STORE_IMAGE || "/hero.png",
    paragraphs: [
      "Por detrás de cada composição há um espaço de encontro, criatividade e atenção aos detalhes. A nossa loja é uma extensão da história da Patrícia e da sua ligação às flores.",
      "Passa para conhecer a marca, partilhar uma ideia ou conversar sobre o teu próximo momento. Antes de visitar, confirma connosco a disponibilidade através dos contactos da loja.",
    ],
  },
  {
    slug: "formacoes",
    title: "Aprender a criar, deixar florescer",
    excerpt: "Descobre as próximas formações, datas e locais e manifesta o teu interesse.",
    kind: "workshops",
    video: process.env.NEXT_PUBLIC_BLOG_TRAINING_VIDEO,
    gallery: [process.env.NEXT_PUBLIC_BLOG_TRAINING_IMAGE_2, process.env.NEXT_PUBLIC_BLOG_TRAINING_IMAGE_3].filter((v): v is string => Boolean(v)),
    category: "Formações",
    readingTime: "3 min",
    image: process.env.NEXT_PUBLIC_BLOG_TRAINING_IMAGE || "/hero.png",
    paragraphs: [
      "Há uma alegria especial em criar com as próprias mãos. Nas formações Momentos em Flor, convidamos-te a explorar a criatividade e a descobrir o universo da arte floral.",
      "Consulta o programa, a data e o local de cada sessão. O pedido de inscrição é uma manifestação de interesse: a equipa entra em contacto para esclarecer as condições e confirmar a tua participação.",
    ],
  },
];

export const getBlogPost = (slug: string) => blogPosts.find((post) => post.slug === slug);
