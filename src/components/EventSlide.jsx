import { motion } from "framer-motion";

const namedThemeColors = {
  terracotta: "#c66a4a",
  yellow: "#f0c94f",
  mustard: "#c99a17",
  lilac: "#b78bc9",
  midnight_navy: "#000C25",
  deep_crimson: "#530711",
  moss_green: "#3D5027",
  velvet_purple: "#50354F",
  teal: "#006D6F",
  emerald: "#005B4F",
  peacock_blue: "#123B70",
  antique_gold: "#C5A15B",
  ivory: "#72725C",
  champagne: "#433C2E",
  beige: "#7A637A",
  rose: "#C9959B"
};

export default function EventSlide({
  label,
  heading,
  date,
  time,
  description,
  headingColor,
  mapsUrl,
  backgroundImage,
  backgroundPosition = "center center",
  qrImage,
  qrAlt = "QR code",
  showDateIcon = true,
  showDescriptionDivider = false,
  eventTheme,
  eventThemeColor,
  eventThemeColors = "",
}) {
  const themeColors = eventThemeColors
    .split(",")
    .map((color) => color.trim())
    .filter(Boolean);

  return (
    <section
      className="event-slide"
      style={{
        backgroundImage: `url("${backgroundImage}")`,
        backgroundPosition,
      }}
    >
      <div className="event-background-overlay"></div>

      <motion.div
        className="event-card event-card-photo"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="event-label">
          {label}
        </p>

        <div className="event-line"></div>

        <h2
          className="event-heading"
          style={{ color: headingColor }}
        >
          {heading}
        </h2>

        <p className="event-description">
          {description}
        </p>

        {showDescriptionDivider && <div className="event-description-line" />}

        <div className="event-details">
          <div className="event-detail">
            {showDateIcon && <span className="event-icon">✦</span>}
            <span>{date}</span>
          </div>

          {time && (
            <div className="event-detail">
              {showDateIcon && <span className="event-icon">◷</span>}
              <span>{time}</span>
            </div>
          )}

          {eventTheme && (
            <div className="event-detail">
              <span className="event-icon" style={{ color: eventThemeColor }}>✨︎</span>
              <span style={{ color: eventThemeColor }}>{eventTheme}</span>
            </div>
          )}
        </div>

        {themeColors.length > 0 && (
          <div className="event-theme-colors">
            <ul className="event-theme-color-list">
              {themeColors.map((color) => (
                <li
                  className="event-theme-color-bubble"
                  key={color}
                  style={{
                    backgroundColor:
                      namedThemeColors[color.toLowerCase()] || color,
                  }}
                  aria-label={color}
                >
                  <span className="visually-hidden">{color}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {mapsUrl && (
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="maps-button"
          >
            VIEW LOCATION
          </a>
        )}

        {qrImage && (
          <div className="qr-section">
            <a href="https://photos.app.goo.gl/DAQVx5hZQaRv1std7" target="_blank" rel="noopener noreferrer">
              <img src={qrImage} alt={qrAlt} className="qr-image" />
            </a>
          </div>
        )}
      </motion.div>
    </section>
  );
}