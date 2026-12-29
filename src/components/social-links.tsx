import Icon, { type IconName } from './icon'

const contactMethods: { icon: IconName; link: string; title: string }[] = [
  {
    icon: 'linkedin',
    link: 'https://www.linkedin.com/in/darrylsnow/',
    title: 'Go to my Linkedin Profile',
  },
  {
    icon: 'github',
    link: 'https://github.com/snowman-repos',
    title: 'See my Github Repos',
  },
  {
    icon: 'at',
    link: 'mailto:0nkn4ztf@anonaddy.com',
    title: 'Email me',
  },
]

const SocialLinks = () => (
  <ul className="o-list--unstyled social-links">
    {contactMethods.map((method) => (
      <li key={method.icon}>
        <a href={method.link} title={method.title} aria-label={method.title}>
          <Icon icon={method.icon} />
        </a>
      </li>
    ))}
  </ul>
)

export default SocialLinks
