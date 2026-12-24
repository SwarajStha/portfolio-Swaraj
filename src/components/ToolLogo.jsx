const ToolLogo = ({ tool, className }) =>
  tool.Icon ? (
    <tool.Icon aria-hidden="true" className={`shrink-0 ${className}`} />
  ) : (
    <img
      src={tool.img}
      alt=""
      loading="lazy"
      decoding="async"
      className={`shrink-0 object-contain ${tool.isDark ? "brightness-0 invert" : ""} ${className}`}
    />
  );

export default ToolLogo;
