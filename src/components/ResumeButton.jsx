const ResumeButton = () => {
  return (
    <a
      href="/Resume.pdf"
      download
      className="inline-flex min-h-[44px] items-center rounded-sm border-2 border-gray-900 bg-transparent px-7 py-2 font-semibold text-gray-900 transition-colors duration-200 hover:bg-gray-900 hover:text-white"
    >
      <svg
        className="mr-2 h-4 w-4 fill-current"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M13 8V2H7v6H2l8 8 8-8h-5zM0 18h20v2H0v-2z" />
      </svg>
      <span>Download CV</span>
    </a>
  );
};

export default ResumeButton;
