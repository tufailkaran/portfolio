import './Marquee.css';

/** Infinite horizontal ticker. Items are duplicated for a seamless loop. */
const Marquee = ({ items, speed = 42, reverse = false }) => (
  <div className="marquee" aria-hidden="true">
    <div
      className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {[...items, ...items].map((item, index) => (
        <span className="marquee-item" key={`${item}-${index}`}>
          {item}
          <span className="marquee-dot" />
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
