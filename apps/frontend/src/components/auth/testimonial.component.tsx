'use client';

import clsx from 'clsx';
import { useT } from '@gitroom/react/translation/get.transation.service.client';

type ProofIconName = 'calendar' | 'schedule' | 'ai' | 'analytics';

type ExampleItem = {
  kind: 'example';
  key: string;
  name: string;
  role: string;
  quote: string;
  photo: string;
};

type FeatureItem = {
  kind: 'feature';
  key: string;
  titleKey: string;
  titleDefault: string;
  descriptionKey: string;
  descriptionDefault: string;
  icon: ProofIconName;
};

type ProofItem = ExampleItem | FeatureItem;

const examples: ExampleItem[] = [
  {
    kind: 'example',
    key: 'valentina',
    name: 'Valentina R.',
    role: 'Fundadora de una tienda de moda',
    quote:
      'Con SocialMKT puedo organizar el contenido de mi tienda y dejar listas las publicaciones con anticipación. Ahora tengo más tiempo para atender a mis clientes.',
    photo: '/brand/socialmkt/people/valentina.png',
  },
  {
    kind: 'example',
    key: 'andres',
    name: 'Andrés M.',
    role: 'Creador de contenido',
    quote:
      'Me gusta tener una vista clara de lo que voy a publicar. SocialMKT me ayuda a mantener una presencia más constante en mis redes.',
    photo: '/brand/socialmkt/people/andres.png',
  },
  {
    kind: 'example',
    key: 'camila',
    name: 'Camila P.',
    role: 'Directora de marketing',
    quote:
      'SocialMKT nos ayuda a organizar el calendario de contenido del equipo en un solo lugar. Trabajar con una visión compartida hace más sencilla la planificación.',
    photo: '/brand/socialmkt/people/camila.png',
  },
  {
    kind: 'example',
    key: 'daniel',
    name: 'Daniel G.',
    role: 'Consultor de marketing digital',
    quote:
      'Poder planificar las publicaciones de diferentes proyectos desde una misma plataforma facilita mucho mi trabajo. La organización del contenido es más clara.',
    photo: '/brand/socialmkt/people/daniel.png',
  },
  {
    kind: 'example',
    key: 'lucia',
    name: 'Lucía T.',
    role: 'Emprendedora de productos artesanales',
    quote:
      'Antes publicaba cuando encontraba un espacio en el día. Con SocialMKT puedo preparar mi contenido con calma y mantener activas las redes de mi emprendimiento.',
    photo: '/brand/socialmkt/people/lucia.png',
  },
  {
    kind: 'example',
    key: 'ricardo',
    name: 'Ricardo A.',
    role: 'Gerente de una empresa de servicios',
    quote:
      'SocialMKT nos permite organizar mejor la comunicación de la empresa. Tener el contenido planificado nos ayuda a ser más consistentes.',
    photo: '/brand/socialmkt/people/ricardo.png',
  },
  {
    kind: 'example',
    key: 'mariana',
    name: 'Mariana S.',
    role: 'Community manager',
    quote:
      'El calendario me da una visión rápida de las publicaciones programadas. Es una forma práctica de ordenar ideas y preparar el contenido de la semana.',
    photo: '/brand/socialmkt/people/mariana.png',
  },
  {
    kind: 'example',
    key: 'felipe',
    name: 'Felipe C.',
    role: 'Creador de contenido de viajes',
    quote:
      'Puedo planear mis publicaciones antes de salir de viaje y concentrarme en crear contenido. Tener todo organizado me da mucha tranquilidad.',
    photo: '/brand/socialmkt/people/felipe.png',
  },
  {
    kind: 'example',
    key: 'laura',
    name: 'Laura V.',
    role: 'Coordinadora de comunicaciones',
    quote:
      'SocialMKT nos ayuda a mantener un calendario de contenido ordenado y a coordinar mejor las publicaciones del equipo. Es útil tener una vista general de nuestra comunicación.',
    photo: '/brand/socialmkt/people/laura.png',
  },
  {
    kind: 'example',
    key: 'santiago',
    name: 'Santiago B.',
    role: 'Fundador de una agencia creativa',
    quote:
      'Para una agencia, organizar el contenido de varios proyectos puede ser un reto. SocialMKT nos ayuda a planificar el trabajo y a mantener el calendario a la vista.',
    photo: '/brand/socialmkt/people/santiago.png',
  },
];

const features: Record<ProofIconName, FeatureItem> = {
  calendar: {
    kind: 'feature',
    key: 'feature-calendar',
    icon: 'calendar',
    titleKey: 'socialmkt_proof_feature_calendar',
    titleDefault: 'Calendario unificado',
    descriptionKey: 'socialmkt_proof_feature_calendar_desc',
    descriptionDefault: 'Semana y mes en una vista.',
  },
  schedule: {
    kind: 'feature',
    key: 'feature-schedule',
    icon: 'schedule',
    titleKey: 'socialmkt_proof_feature_schedule',
    titleDefault: 'Programación por canal',
    descriptionKey: 'socialmkt_proof_feature_schedule_desc',
    descriptionDefault: 'Elige dónde y cuándo se publica.',
  },
  ai: {
    kind: 'feature',
    key: 'feature-ai',
    icon: 'ai',
    titleKey: 'socialmkt_proof_feature_ai',
    titleDefault: 'Borradores con IA',
    descriptionKey: 'socialmkt_proof_feature_ai_desc',
    descriptionDefault: 'Ideas y texto para arrancar.',
  },
  analytics: {
    kind: 'feature',
    key: 'feature-analytics',
    icon: 'analytics',
    titleKey: 'socialmkt_proof_feature_analytics',
    titleDefault: 'Analíticas',
    descriptionKey: 'socialmkt_proof_feature_analytics_desc',
    descriptionDefault: 'Revisa qué contenido funciona mejor.',
  },
};

// First five supplied profiles form the top row of the reference sheet;
// the other five form the bottom row. Features are interleaved in the wall.
const firstColumn: ProofItem[] = [
  features.calendar,
  examples[0],
  examples[1],
  examples[2],
  features.schedule,
  examples[3],
  examples[4],
];

const secondColumn: ProofItem[] = [
  features.ai,
  examples[5],
  examples[6],
  examples[7],
  features.analytics,
  examples[8],
  examples[9],
];

const ProofIcon = ({ name }: { name: ProofIconName }) => {
  const common = {
    xmlns: 'http://www.w3.org/2000/svg',
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  if (name === 'calendar') {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </svg>
    );
  }

  if (name === 'schedule') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }

  if (name === 'ai') {
    return (
      <svg {...common}>
        <path d="m12 3 1.7 4.6L18 9.3l-4.3 1.7L12 15.6l-1.7-4.6L6 9.3l4.3-1.7L12 3Z" />
        <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M5 20v-7M12 20V5M19 20v-11M3 20h18" />
    </svg>
  );
};

const ExampleCard = ({
  item,
  duplicate,
}: {
  item: ExampleItem;
  duplicate?: boolean;
}) => (
  <article className="smk-proof-card" aria-hidden={duplicate || undefined}>
    <div className="smk-proof-example-head">
      <img
        src={item.photo}
        alt=""
        width={40}
        height={40}
        loading="eager"
        decoding="async"
        className="smk-proof-avatar"
      />
      <div className="min-w-0">
        <div className="smk-proof-name">{item.name}</div>
        <div className="smk-proof-role">{item.role}</div>
      </div>
    </div>
    <blockquote className="smk-proof-quote">
      <p>«{item.quote}»</p>
    </blockquote>
  </article>
);

const FeatureCard = ({
  item,
  duplicate,
}: {
  item: FeatureItem;
  duplicate?: boolean;
}) => {
  const t = useT();

  return (
    <article
      className="smk-proof-card smk-proof-card--feature"
      aria-hidden={duplicate || undefined}
    >
      <div className="smk-proof-feature-head">
        <span className="smk-proof-feature-icon">
          <ProofIcon name={item.icon} />
        </span>
        <div className="min-w-0">
          <div className="smk-proof-feature-title">
            {t(item.titleKey, item.titleDefault)}
          </div>
          <div className="smk-proof-feature-desc">
            {t(item.descriptionKey, item.descriptionDefault)}
          </div>
        </div>
      </div>
    </article>
  );
};

const ProofColumn = ({
  items,
  direction,
  secondary,
}: {
  items: ProofItem[];
  direction: 'up' | 'down';
  secondary?: boolean;
}) => (
  <div
    className={clsx(
      'smk-proof-column',
      secondary && 'smk-proof-column--secondary'
    )}
  >
    <div
      className={clsx(
        'smk-proof-track',
        direction === 'up'
          ? 'smk-proof-track--up'
          : 'smk-proof-track--down'
      )}
    >
      {[...items, ...items].map((item, index) =>
        item.kind === 'feature' ? (
          <FeatureCard
            key={`${item.key}-${index}`}
            item={item}
            duplicate={index >= items.length}
          />
        ) : (
          <ExampleCard
            key={`${item.key}-${index}`}
            item={item}
            duplicate={index >= items.length}
          />
        )
      )}
    </div>
  </div>
);

export const TestimonialComponent = () => {
  const t = useT();

  return (
    <section
      className="smk-proof"
      aria-label={t('socialmkt_proof_region', 'Ejemplos de uso de SocialMKT')}
    >
      <div className="smk-proof-head">
        <img
          src="/brand/socialmkt/socialmkt-horizontal-blanco.png"
          alt="SocialMKT"
          width={216}
          height={72}
          className="smk-proof-logo"
        />
      </div>

      <div className="smk-proof-intro">
        <h2 className="smk-proof-title">
          {t('socialmkt_proof_title', 'Tu contenido, en orden.')}
        </h2>
        <p className="smk-proof-subtitle">
          {t(
            'socialmkt_proof_subtitle',
            'Organiza, programa y analiza lo que publicas desde un solo lugar.'
          )}
        </p>
      </div>

      <div className="smk-proof-label">
        <span className="smk-proof-label-dot" />
        {t('socialmkt_proof_examples', 'Ejemplos de uso')}
      </div>

      <div className="smk-proof-marquee">
        <div className="smk-proof-columns">
          <ProofColumn
            items={firstColumn}
            direction="up"
          />
          <ProofColumn
            items={secondColumn}
            direction="down"
            secondary
          />
        </div>
      </div>
    </section>
  );
};
