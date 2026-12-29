import MetaInfo from './meta-info'
import ProfilePicture from './profile-picture'
import SocialLinks from './social-links'

type Props = {
  image: { src: string; width: number; height: number }
  onPictureClick: () => void
}

const Intro = ({ image, onPictureClick }: Props) => (
  <div className="intro">
    <div>
      <ProfilePicture {...image} onClick={onPictureClick} />
    </div>
    <div>
      <h1>Darryl Snow</h1>
      <p className="intro__tagline">Digital Product Manager</p>
      <SocialLinks />
      <MetaInfo />
    </div>
  </div>
)

export default Intro
