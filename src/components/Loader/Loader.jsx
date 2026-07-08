const Loader = ({ onFinish }) => {
  // shorter loader for snappy UX
  setTimeout(() => onFinish(), 1200);

  const logoSrc = new URL('../../assets/logo.png', import.meta.url).href;

  return (
    <div className="h-screen flex items-center justify-center bg-[#050816] text-white">
      <div className="loader-wrap">
        <img src={logoSrc} alt="Pent26 logo" className="loader-logo" />
      </div>
    </div>
  );
};

export default Loader;
