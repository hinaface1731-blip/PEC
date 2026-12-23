'use client'
import Image from 'next/image'
import Link from '@/components/localized-link'
import { useLanguage } from '@/components/language-provider'
import { LicensesSection } from '@/components/home/licenses-section'
import { StatsSection } from '@/components/home/stats-section'
const history = [
  ['2008', 'Основание Полярной Экспедиционной Компании', 'Polar Expedition Company founded'],
  ['2009', 'Начало работ на золоторудных месторождениях', 'First fieldwork at gold deposits'],
  [
    '2010',
    'Первые экспедиции на Дальний Восток и Крайний Север',
    'Field operations expand to the Russian Far East and Far North',
  ],
  ['2012', 'Открытие собственной аналитической лаборатории', 'In-house analytical laboratory opens'],
  ['2020', 'Внедрение трёхмерного моделирования', 'Adoption of 3D modelling'],
]
export function AboutContent() {
  const { t } = useLanguage()
  return (
    <>
      <article className="story">
        <div className="shell opening spread">
          <div>
            <p className="eyebrow">{t('О компании', 'About PEC')}</p>
            <h1 className="display">{t('Полярная Экспедиционная Компания', 'Polar Expedition Company')}</h1>
            <p className="lead">
              {t(
                'С 2008 года мы ведём геологоразведку в Арктике, Сибири и на Дальнем Востоке. Проектируем работы, собираем полевые данные и готовим материалы для подсчёта и защиты запасов.',
                'Since 2008 we have explored for minerals in the Arctic, Siberia and the Russian Far East. We design programmes, acquire field data and prepare reserve estimates for review.',
              )}
            </p>
          </div>
          <Image
            src="/editorial/team.webp"
            alt={t('Команда ПЭК в тундре', 'PEC crew in the tundra')}
            priority
            width={1900}
            height={1425}
            sizes="(min-width:900px) 48vw, 95vw"
          />
        </div>
        <div className="paper">
          <StatsSection />
        </div>
        <section className="shell block-space spread">
          <div>
            <h2 className="heading">{t('История компании', 'Our history')}</h2>
            <ol>
              {history.map(([year, ru, en]) => (
                <li key={year}>
                  <b>{year}</b>
                  {t(ru, en)}
                </li>
              ))}
            </ol>
          </div>
          <figure>
            <Image
              src="/editorial/sample.webp"
              alt={t('Полевые специалисты за работой', 'Field specialists at work')}
              width={1280}
              height={853}
              sizes="(min-width:900px) 46vw, 95vw"
            />
            <figcaption className="fine">
              {t('Работа с пробами в поле', 'Sample handling in the field')}
            </figcaption>
          </figure>
        </section>
        <section className="cycle">
          <div className="shell block-space">
            <div className="section-title">
              <h2 className="heading">{t('Экспедиции в Арктике', 'Arctic expeditions')}</h2>
              <p>
                {t(
                  'Сроки завоза зависят от сезона. На удалённых участках приходится заранее планировать доставку топлива, размещение людей и работу техники.',
                  'Seasonal access determines supply schedules. Fuel deliveries, accommodation and equipment use all require advance planning at remote sites.',
                )}
              </p>
            </div>
            <Image
              className="panorama"
              src="/editorial/field.webp"
              width={2000}
              height={1333}
              sizes="(min-width:1500px) 1400px, 94vw"
              alt={t('Буровая площадка на снегу', 'Drilling site in the snow')}
            />
            <div className="spread">
              <div>
                <h3>{t('Красноярск', 'Krasnoyarsk')}</h3>
                <p>
                  {t(
                    'Головной офис компании находится на улице Ленина, 84. Здесь можно обсудить программу работ и передать техническое задание.',
                    'Our head office is at 84 Lenina Street. Contact the team to discuss your work programme or submit a brief.',
                  )}
                </p>
              </div>
              <div>
                <h3>{t('Хатанга', 'Khatanga')}</h3>
                <p>
                  {t(
                    'Производственная база на улице Полярной, 8. Через Хатангу идёт снабжение экспедиций на Таймыре.',
                    'The operations base at 8 Polyarnaya Street supports supply runs to expeditions on the Taimyr Peninsula.',
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="shell block-space spread">
          <Image
            src="/editorial/camp.webp"
            alt={t('Полевой лагерь на закате', 'Field camp at sunset')}
            width={1400}
            height={934}
            sizes="(min-width:900px) 46vw, 95vw"
          />
          <div>
            <h2 className="heading">{t('Люди и техника', 'Crews and equipment')}</h2>
            <p className="lead">
              {t(
                'Геологи и геофизики намечают участки для проверки. Буровые и горные бригады вскрывают разрез, маркшейдеры определяют положение выработок. Пробы поступают в лабораторию, а результаты возвращаются геологам для построения модели.',
                'Geologists and geophysicists identify targets. Drilling and trenching expose the section, surveyors locate workings, and the laboratory analyses samples. Geologists use the results to refine the model.',
              )}
            </p>
            <h3>{t('Безопасность и экология', 'Safety and environment')}</h3>
            <p>
              {t(
                'Меры безопасности закладываем в проект работ. В программу экологического мониторинга могут входить отбор проб почвы и воды, оценка воздействия и подготовка проекта рекультивации.',
                'Safety measures form part of the exploration design. Environmental work can include soil and water sampling, impact assessment and reclamation planning.',
              )}
            </p>
            <div className="index-links mt-8">
              {[
                ['/projects', 'Наши проекты', 'Projects'],
                ['/equipment', 'Техника', 'Equipment'],
                ['/career', 'Работа в компании', 'Careers'],
                ['/contacts#brief', 'Обсудить проект', 'Discuss a project'],
              ].map(([href, ru, en]) => (
                <Link key={href} href={href}>
                  {t(ru, en)} ↗
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
      <LicensesSection />
    </>
  )
}
