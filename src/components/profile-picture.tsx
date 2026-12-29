import type { MouseEvent } from 'react'

type Props = {
  src: string
  width: number
  height: number
  onClick: () => void
}

const ProfilePicture = ({ src, width, height, onClick }: Props) => {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onClick()
  }

  return (
    <a
      className="profile-picture"
      href="#facts"
      onClick={handleClick}
      title="Find out more about me..."
    >
      <div className="profile-picture__frame">
        <img
          className="profile-picture__image"
          src={src}
          width={width}
          height={height}
          alt="Darryl Snow"
        />
      </div>
    </a>
  )
}

export default ProfilePicture
