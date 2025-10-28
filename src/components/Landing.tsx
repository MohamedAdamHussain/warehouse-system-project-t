

interface LandingProps {
  title: string;
  subTitle: string;
}

const Landing = ({ title, subTitle }: LandingProps) => {
  return (
    <div className="h-36 p-4">
        <h1 className="title my-4 text-end">{title}</h1>
        <h3 className="sub-title text-end">{subTitle}</h3>
    </div>
  );
};

export default Landing;
