import { useCallback, useState } from 'react'

import Intro from './intro'
import Modal from './modal'
import Snowfall from './snowfall'

type Props = {
  image: { src: string; width: number; height: number }
}

const Home = ({ image }: Props) => {
  const [modalOpen, setModalOpen] = useState(false)
  const toggleModal = useCallback(() => setModalOpen((open) => !open), [])

  return (
    <>
      <section className="o-section">
        <Snowfall />
        <Intro image={image} onPictureClick={toggleModal} />
      </section>
      <Modal isOpen={modalOpen} onClose={toggleModal} />
    </>
  )
}

export default Home
