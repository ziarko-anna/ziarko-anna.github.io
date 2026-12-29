export interface Project {
  slug: string
  title: string
  cover: string
  description: string
  content: PortfolioComponent[]
  hideCover?: boolean
  dropdownTitle?: string
}

export class PortfolioComponent {
  image?: string;
  text?: string;
  header: boolean;

  constructor(text?: string, image?: string, header?: boolean) {
    const base = import.meta.env.BASE_URL;

    this.image = image === null || image === undefined ? undefined : `${base}${image}`;
    this.text = text;
    this.header = header ?? false;
  }
}

const base = import.meta.env.BASE_URL

export const projects: Project[] = [
  {
    slug: '1',
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing.',
    cover: `${base}images/cover.png`,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris ullamcorper sed nulla eu fringilla. Suspendisse at dolor eu metus cursus sollicitudin. Nunc a iaculis dui, vel hendrerit ante. Curabitur varius libero id tortor suscipit scelerisque. Vestibulum eget turpis ullamcorper, laoreet elit dui.',
    content: [
      new PortfolioComponent('hello', undefined, true),
      new PortfolioComponent('this is my project', 'images/cover.png'),
      new PortfolioComponent('I really like my project! I really like my project! I really like my project! I really like my project! I really like my project! I really like my project! I really like my project! I really like my project! I really like my project! '),
      new PortfolioComponent(undefined, 'images/cover.png')
    ],
    hideCover: true,
    dropdownTitle: "My cool project"
  },
  {
    slug: '2',
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing.',
    cover: `${base}images/cover.png`,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris ullamcorper sed nulla eu fringilla. Suspendisse at dolor eu metus cursus sollicitudin. Nunc a iaculis dui, vel hendrerit ante. Curabitur varius libero id tortor suscipit scelerisque. Vestibulum eget turpis ullamcorper, laoreet elit dui.',
    content: [
      new PortfolioComponent('hello', undefined, true),
      new PortfolioComponent('this is my project', 'images/cover.png'),
      new PortfolioComponent(undefined, 'images/cover.png')
    ]
  },
  {
    slug: '3',
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing.',
    cover: `${base}images/cover.png`,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris ullamcorper sed nulla eu fringilla. Suspendisse at dolor eu metus cursus sollicitudin. Nunc a iaculis dui, vel hendrerit ante. Curabitur varius libero id tortor suscipit scelerisque. Vestibulum eget turpis ullamcorper, laoreet elit dui.',
    content: [
      new PortfolioComponent('hello', undefined, true),
      new PortfolioComponent('this is my project', 'images/cover.png'),
      new PortfolioComponent(undefined, 'images/cover.png')
    ]
  },
]
