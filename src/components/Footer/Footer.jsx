import './Footer.css';

const socialMedia = [
  {
    name: 'Facebook',
    url: 'https://facebook.com',
    icon: 'https://cdn-icons-png.flaticon.com/512/733/733547.png',
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com',
    icon: 'https://cdn-icons-png.flaticon.com/512/733/733579.png',
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com',
    icon: 'https://cdn-icons-png.flaticon.com/512/733/733558.png',
  },
  {
    name: 'Whatsapp',
    url: 'https://wa.me',
    icon: 'https://cdn-icons-png.flaticon.com/512/174/174879.png',
  }
];

function Footer() {
  return (
    <footer className="footer">
      <div className="socials">
        {socialMedia.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={social.icon} alt={social.name} />
          </a>
        ))}
      </div>
      <p className="copy">© 2026 jccparaguay. Todos los derechos reservados.</p>
    </footer>
  );
}

export default Footer;
