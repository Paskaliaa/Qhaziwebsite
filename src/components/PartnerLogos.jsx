export default function PartnerLogos({ partners }) {
  return (
    <div className="partners-strip">
      {partners.map((partner) => (
        <div className="partner-logo" key={partner.name} title={partner.name}>
          <img src={partner.logo} alt={`${partner.name} logo`} width="160" height="80" />
        </div>
      ))}
    </div>
  )
}
