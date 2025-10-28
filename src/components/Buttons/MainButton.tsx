interface MainButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

const MainButton = ({ onClick, children, disabled, className }: MainButtonProps) => {
  return (
    <button
      className={`w-auto h-fit bg-[#0065a0] p-2.5 rounded-lg text-white hover:bg-[#0076bb] self-end mx-1 ${className}`}
      onClick={() => onClick()}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export default MainButton;
