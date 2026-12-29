import at from '../images/icons/at.svg?raw'
import github from '../images/icons/github.svg?raw'
import linkedin from '../images/icons/linkedin.svg?raw'
import placeholder from '../images/icons/placeholder.svg?raw'
import success from '../images/icons/success.svg?raw'
import time from '../images/icons/time.svg?raw'

// Remove the XML prolog, comments and editor-generated ids (e.g. id="Capa_1"),
// which would otherwise repeat when the same icon is used more than once.
const strip = (svg: string): string =>
  svg
    .replace(/<\?xml[\s\S]*?\?>|<!--[\s\S]*?-->/g, '')
    .replace(/\sid="[^"]*"/g, '')
    .trim()

const icons = {
  at: strip(at),
  github: strip(github),
  linkedin: strip(linkedin),
  placeholder: strip(placeholder),
  success: strip(success),
  time: strip(time),
}

export type IconName = keyof typeof icons

const Icon = ({ icon }: { icon: IconName }) => (
  <span className="icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[icon] }} />
)

export default Icon
