const Background = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">

      <div className="absolute inset-0 bg-[#050816]" />

      <div className="absolute left-[-150px] top-20 w-[500px] h-[500px] rounded-full bg-cyan-500/15 blur-[180px]" />

      <div className="absolute right-[-150px] bottom-20 w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[180px]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(5,8,22,0.9))]" />

    </div>
  );
};

export default Background;