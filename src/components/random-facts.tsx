import { useEffect, useState, type ReactNode } from 'react'

const FactLink = ({
  href,
  title,
  children,
}: {
  href: string
  title: string
  children: ReactNode
}) => (
  <a className="fact__link" href={href} title={title}>
    {children}
  </a>
)

const Emoji = ({ children }: { children: string }) => (
  <>
    <br />
    <span role="img" aria-hidden="true">
      {children}
    </span>
  </>
)

const facts: ReactNode[] = [
  <>
    I used to be a&nbsp;
    <FactLink href="https://www.youtube.com/watch?v=8myh_7RrAck" title="Watch me in action!">
      TV weatherman
    </FactLink>
    <Emoji>☃️</Emoji>
  </>,
  <>
    I brew my own beer
    <Emoji>🍺</Emoji>
  </>,
  <>
    I once delayed a Chinese military aircraft by accidentally bowling a sack of pomelos down the
    runway...
    <Emoji>✈️</Emoji>
  </>,
  <>
    I once dressed up as a rabbit, walked into a supermarket, and bought all of the carrots.
    <Emoji>🐰</Emoji>
  </>,
  <>
    I was Time Magazine&nbsp;
    <FactLink
      href="http://content.time.com/time/specials/packages/0,28757,2019341,00.html"
      title="I'm pretty sure they were referring to me..."
    >
      Person of the Year
    </FactLink>
    &nbsp;in 2006
    <Emoji>🏅</Emoji>
  </>,
  <>
    I like listening to&nbsp;
    <FactLink href="https://youtu.be/s36eQwgPNSE" title="Listen to my totally tubular playlist">
      80&apos;s music
    </FactLink>
    <Emoji>😎</Emoji>
  </>,
  <>
    I designed the logo for&nbsp;
    <FactLink href="https://en.wikipedia.org/wiki/Snow_(beer)" title="Guess how I got this gig...">
      Snow beer
    </FactLink>
    <br />
    <small>
      <em>(the best-selling beer brand in the world)</em>
    </small>
    <Emoji>🍺</Emoji>
  </>,
  <>
    I like eating unusual things...
    <Emoji>🧠</Emoji>
  </>,
  <>
    I like hot weather
    <Emoji>☀️</Emoji>
  </>,
  <>
    I like spicy food
    <Emoji>🌶️</Emoji>
  </>,
  <>
    I like reading non-fiction
    <Emoji>📖</Emoji>
  </>,
  <>
    I like swimming
    <Emoji>🏊</Emoji>
  </>,
  <>
    I once&nbsp;
    <FactLink
      href="https://youtu.be/XwJ4tcCHQHg"
      title="I was the lead role, taught him everything he knows"
    >
      co-starred
    </FactLink>
    &nbsp;in a production with Henry Cavill
    <Emoji>🦸</Emoji>
  </>,
  <>
    I used to have a pet Macaw that could fold clothes.
    <Emoji>🦜</Emoji>
  </>,
  <>
    I have a dog called Fattypants.
    <Emoji>🐶</Emoji>
  </>,
  <>
    I have travelled to 35 countries.
    <Emoji>🌏</Emoji>
  </>,
  <>
    I set up my own company at age 16 to pay for university.
    <Emoji>💸</Emoji>
  </>,
  <>
    I once ran myself over with a jet ski.
    <Emoji>🌊</Emoji>
  </>,
  <>
    I got my first credit card at age 34.
    <Emoji>💳</Emoji>
  </>,
  <>
    I will eat any part of any animal or vegetable. Except potato.
    <Emoji>🥔</Emoji>
  </>,
  <>
    I once got dysentery after drinking from a mountain stream.
    <Emoji>🏔️</Emoji>
  </>,
  <>
    I once spent a night in a Beijing jail cell after refusing to apologise on behalf of the
    8-nation alliance for burning down the Old Summer Palace in 1860.
    <Emoji>👮</Emoji>
  </>,
  <>
    I sometimes like to sleep halfway down the bed so that my feet dangle off the end because it
    makes me feel tall.
    <Emoji>🛌</Emoji>
  </>,
  <>
    My hand-eye coordination is so bad that I brush my teeth by moving my head instead of moving the
    toothbrush.
    <Emoji>🦷</Emoji>
  </>,
  <>
    Despite over 41 years of practice, I&apos;m still no good at tying shoe laces.
    <Emoji>👟</Emoji>
  </>,
  <>I once smuggled a 2.2m man into a music festival using a suitcase and a fake ID.</>,
]

const randomIndex = (exclude?: number): number => {
  let next = Math.floor(Math.random() * facts.length)
  if (next === exclude) next = (next + 1) % facts.length
  return next
}

const RandomFacts = () => {
  // Start on a fixed fact so the build-time HTML matches; pick a random one in the browser.
  const [fact, setFact] = useState(0)
  const [isFaded, setFaded] = useState(false)

  useEffect(() => setFact(randomIndex()), [])

  const showNewFact = () => {
    setFaded(true)
    setTimeout(() => {
      setFaded(false)
      setFact((current) => randomIndex(current))
    }, 150)
  }

  return (
    <div className="fact">
      <button
        type="button"
        className="fact__button"
        onClick={showNewFact}
        aria-label="Show another fact"
      >
        &#8635;
      </button>
      <h2 className={`fact__text${isFaded ? ' is-faded-out' : ''}`} aria-live="polite">
        {facts[fact]}
      </h2>
    </div>
  )
}

export default RandomFacts
