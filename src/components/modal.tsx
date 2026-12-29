import { useEffect } from 'react'

import RandomFacts from './random-facts'

type Props = {
  isOpen: boolean
  onClose: () => void
}

const Modal = ({ isOpen, onClose }: Props) => {
  useEffect(() => {
    document.documentElement.classList.toggle('has-open-modal', isOpen)
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  return (
    <div
      id="facts"
      className={`modal${isOpen ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Random facts about me"
      aria-hidden={!isOpen}
    >
      <RandomFacts />
      <button type="button" className="modal__close" onClick={onClose} aria-label="Close" />
    </div>
  )
}

export default Modal
